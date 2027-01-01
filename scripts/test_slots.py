"""整机测试名额：几个工作树、几个会话同时跑测试时按名额排队，不让整机被压满（ADR-0172、ADR-0185）。

每个名额是锁目录里的两把操作系统文件锁，所有工作树与检出共用一个目录：`slot-<n>.lock` 管归属，
`slot-<n>.lend.lock` 管使用。正式运行两把都拿；`auto` 与含浏览器用例的定向调试占 1 个名额，全量占满全部名额。
锁随进程退出（含被强行结束）自动释放；旁边的记录只用来告诉别人谁占着、谁借着、预计还要多久，
进程已退出或 pid 被复用的记录不算数。

排队复用 `test_evidence` 的票，只有排在最前面的（队首）去拿归属锁，后到的不插队：
- 队首空出哪个名额就先占哪个，凑到一部分也占着不放，凑齐后再拿各名额的使用锁开跑。同一时间至多一个运行
  占着一部分名额，两个多名额运行不会各占一部分互相等。
- 队首占住、暂时还用不上的名额可以回填：后面只要 1 个名额的票只拿它的使用锁，前提是自己的预计耗时不超过
  队首最早能凑齐名额还要等的时间（按各持有者的预计耗时与已运行时长估）。估不出耗时的不回填；持有者超时后
  估计归零，不再有新的回填，队首最多晚开跑回填任务超出的那一段。

全量运行先排名额、后拿全量锁（ADR-0187）：凑齐归属、等借用者归还后，只占着归属去排全量锁，拿到锁再取使用锁开跑。
持全量锁的集成补验（`priority`）不排队，直接取空着的使用锁，包括队首与等锁全量占住的名额；它等名额时，
别的运行不再新取使用锁、已取了一部分的先放回。全量锁同一时刻只有一个持有者，补验不会互相争。
"""
from __future__ import annotations

import json
import math
import os
import sys
import time
from contextlib import ExitStack, contextmanager
from pathlib import Path

from filelock import FileLock, Timeout

from . import test_evidence
from .test_evidence import t

#: 名额数。各会话应使用同一个值；不进测试记录的环境指纹。
SLOTS_VARIABLE = "PEACH_TEST_SLOTS"
#: 持有名额的运行把自己的 pid 写进这个变量，它派出的分片与隔离重跑看到就不再排队，免得自己等自己。
HELD_VARIABLE = "PEACH_TEST_SLOTS_HELD"
DEFAULT_SLOTS = 2
#: 定向调试不含浏览器用例、且只点了这么多个测试文件以内时不占名额。
FOCUS_FREE_FILES = 10
#: 默认一直排队、按先后取；只有 `machine_lock.py --wait` 这类显式时限才会超时退出。
WAIT_SECONDS = math.inf
REPORT_SECONDS = 60
POLL_SECONDS = 0.2


class SlotTimeout(Exception):
    """等满时限仍没取得所需名额。"""


def slot_dir() -> Path:
    """整机共用的名额目录，不随工作树或检出变化。

    不放进应用自己的 `%LOCALAPPDATA%\\Peach`：那是已装 Peach 的目录，测试设施不往里写。"""
    base = os.environ.get("LOCALAPPDATA") or str(Path.home() / ".local" / "state")
    return Path(base) / "peach-test-locks" / "slots"


def slot_count(environ=None) -> int:
    raw = (os.environ if environ is None else environ).get(SLOTS_VARIABLE, "").strip()
    if not raw:
        return DEFAULT_SLOTS
    if not raw.isdigit() or int(raw) < 1:
        raise ValueError(t("test_slots.badCount", variable=SLOTS_VARIABLE, value=raw))
    return int(raw)


def exempt(environ=None) -> bool:
    """CI 每个作业一台机器，不排队；父进程已持有名额时，子进程沿用。"""
    values = os.environ if environ is None else environ
    return values.get("CI") == "true" or bool(values.get(HELD_VARIABLE))


def focus_needs_slot(selectors: list[str]) -> bool:
    """定向调试是否占名额：含浏览器用例，或点到的测试文件超过 `FOCUS_FREE_FILES` 个。"""
    parts = {part.strip() for value in selectors for part in value.split(",") if part.strip()}
    if any(part.startswith("frontend/e2e/") for part in parts):
        return True
    files = {part if part.startswith("frontend/")
             else part.removeprefix("tests/").removeprefix("tests.").removesuffix(".py").split(".")[0]
             for part in parts}
    return len(files) > FOCUS_FREE_FILES


def _slot_path(folder: Path, number: int) -> Path:
    return folder / f"slot-{number}.lock"


def _use_path(folder: Path, number: int) -> Path:
    return folder / f"slot-{number}.lend.lock"


def _number(lock: FileLock) -> int:
    return int(Path(lock.lock_file).name.split(".")[0].removeprefix("slot-"))


def _live(lock_path: Path, now: float) -> dict | None:
    """锁旁边那份记录；进程已退出、pid 被复用或读不出时返回 None。"""
    try:
        note = json.loads(test_evidence.holder_path(lock_path).read_text(encoding="utf-8"))
        return note if test_evidence.process_alive(note, now) else None
    except (OSError, ValueError, KeyError, TypeError):
        return None


def _write(lock_path: Path, note: dict) -> Path | None:
    record = test_evidence.holder_path(lock_path)
    pending = record.with_suffix(".tmp")
    try:
        pending.write_text(json.dumps(note, ensure_ascii=False), encoding="utf-8")
        pending.replace(record)
        return record
    except OSError:
        # 记录只是旁证；正被别人读着写不进去时，别人看到的是「信息暂未取得」，也不会据此回填。
        pending.unlink(missing_ok=True)
        return None


def _note(scope: str, root: str, **extra: object) -> dict:
    return {"pid": os.getpid(), "created": time.time(),
            "process_started": test_evidence._process_started(os.getpid()),
            "started_at": time.strftime("%Y-%m-%d %H:%M:%S"), "scope": scope, "root": root, **extra}


def remaining(note: dict, now: float) -> float | None:
    """持有者预计还要跑多久（秒）；没写预计耗时的返回 None。已超时的算 0。"""
    estimate = note.get("estimate")
    if not isinstance(estimate, (int, float)) or isinstance(estimate, bool) or estimate <= 0:
        return None
    return max(0.0, float(note["created"]) + float(estimate) - now)


def backfill_window(folder: Path, total: int, head_need: int, now: float | None = None) -> float | None:
    """队首最早还要等多久（秒）才能凑齐名额；估不出时返回 None，不回填。

    只看各名额的记录：队首已占住几个，其余名额的持有者预计何时跑完，队首还缺几个就取第几早的那个。
    有名额没有活记录（刚空出、正在交接、记录写失败）、有名额被等全量锁的运行占着、或该看的持有者没写预计耗时，
    都算估不出。"""
    now = time.time() if now is None else now
    reserved, left = 0, []
    for number in range(1, total + 1):
        note = _live(_slot_path(folder, number), now)
        if note is None or note.get("gate"):
            # 凑齐后在等全量锁的运行何时开跑估不出，借出去会让它拿到锁后还得等借用者。
            return None
        if note.get("waiting"):
            reserved += 1
            continue
        seconds = remaining(note, now)
        if seconds is None:
            return None
        left.append(seconds)
    missing = head_need - reserved
    if missing <= 0 or len(left) < missing:
        return None
    return sorted(left)[missing - 1]


def _fits(estimate: object, window: float | None) -> bool:
    return (window is not None and isinstance(estimate, (int, float)) and not isinstance(estimate, bool)
            and 0 < estimate <= window)


def _ticket(path: Path) -> dict | None:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def _priority_path(folder: Path) -> Path:
    """只用它旁边的记录表示「补验在等名额」，这把锁本身没人拿。"""
    return folder / "priority.lock"


def priority_waiting(folder: Path) -> bool:
    """持全量锁的集成补验正在等名额。它自己只调 `_prioritized`，看到这份请求的都是别的运行。"""
    return _live(_priority_path(folder), time.time()) is not None


def _prioritized(folder: Path, total: int, need: int, note: dict) -> list[FileLock] | None:
    """持全量锁的补验一次取齐 `need` 把空着的使用锁；取不齐就全部放回，不占着一部分等别人。"""
    taken = []
    for number in range(1, total + 1):
        lock = FileLock(_use_path(folder, number))
        try:
            lock.acquire(timeout=0)
        except Timeout:
            continue
        taken.append(lock)
        if len(taken) == need:
            for held_lock in taken:
                _write(Path(held_lock.lock_file), {**note, "created": time.time(), "priority": True})
            return taken
    for lock in reversed(taken):
        lock.release()
    return None


def _priority(folder: Path, total: int, need: int, wait_seconds: float, report_seconds: float,
              note: dict) -> list[FileLock]:
    request = _priority_path(folder)
    deadline = time.monotonic() + max(wait_seconds, 0)
    next_report = time.monotonic()
    try:
        while True:
            _write(request, {**note, "created": time.time(), "need": need})
            taken = _prioritized(folder, total, need, note)
            if taken is not None:
                return taken
            remaining_wait = deadline - time.monotonic()
            if remaining_wait <= 0:
                raise SlotTimeout(t("test_slots.timedOut", minutes=f"{wait_seconds / 60:g}"))
            if time.monotonic() >= next_report:
                print(describe(folder, total, need, 0, remaining_wait), file=sys.stderr, flush=True)
                next_report = time.monotonic() + report_seconds
            time.sleep(min(POLL_SECONDS, remaining_wait))
    finally:
        test_evidence.holder_path(request).unlink(missing_ok=True)


def _borrow(folder: Path, total: int, ahead: list[Path], estimate: float, note: dict) -> FileLock | None:
    """回填：借队首占住、暂时还用不上的一个名额的使用锁；估不及、前面有更早的可回填票时不借。"""
    if priority_waiting(folder):
        return None
    head = _ticket(ahead[0])
    if head is None or not isinstance(head.get("need"), int) or head["need"] < 2:
        return None
    window = backfill_window(folder, total, head["need"])
    if not _fits(estimate, window):
        return None
    for path in ahead[1:]:
        earlier = _ticket(path)
        # 读不出的票当它也能回填，让它先；回填之间同样按到达先后。
        if earlier is None or earlier.get("need") == 1 and _fits(earlier.get("estimate"), window):
            return None
    now = time.time()
    for number in range(1, total + 1):
        owner = _live(_slot_path(folder, number), now)
        if owner is None or not owner.get("waiting"):
            continue
        lock = FileLock(_use_path(folder, number))
        try:
            lock.acquire(timeout=0)
        except Timeout:
            continue
        # 拿到后再核一遍：队首可能就在刚才凑齐了名额，这时立刻还回去，不让它等这一轮。
        if _fits(estimate, backfill_window(folder, total, head["need"])):
            _write(Path(lock.lock_file), {**note, "created": time.time(), "estimate": estimate, "borrowed": True})
            return lock
        lock.release()
        return None
    return None


def _take(folder: Path, total: int, need: int, owned: list[FileLock], note: dict) -> None:
    """队首拿归属锁：空出哪个占哪个，凑到一部分也占着，并写下「队首占住」的记录。"""
    have = {_number(lock) for lock in owned}
    for number in range(1, total + 1):
        if len(owned) == need:
            return
        if number in have:
            continue
        lock = FileLock(_slot_path(folder, number))
        try:
            lock.acquire(timeout=0)
        except Timeout:
            continue
        owned.append(lock)
        _write(Path(lock.lock_file), {**note, "created": time.time(), "waiting": True, "need": need})


def _use(folder: Path, owned: list[FileLock], used: list[FileLock]) -> bool:
    """凑齐归属后拿各名额的使用锁；借用者还在跑的名额等它跑完。

    持全量锁的补验在等名额时先让它：已拿到的使用锁放回，不新取，免得两边各拿一部分互相等。"""
    if priority_waiting(folder):
        _drop(used)
        return False
    have = {_number(lock) for lock in used}
    for lock in owned:
        number = _number(lock)
        if number in have:
            continue
        use = FileLock(_use_path(folder, number))
        try:
            use.acquire(timeout=0)
        except Timeout:
            continue
        used.append(use)
    return len(used) == len(owned)


def _drop(locks: list[FileLock]) -> None:
    for lock in reversed(locks):
        lock.release()
    locks.clear()


def holders(folder: Path, total: int, now: float | None = None) -> list[dict]:
    """当前还活着的名额持有者、队首的占位与回填借用，按名额编号。"""
    now = time.time() if now is None else now
    found = []
    for number in range(1, total + 1):
        for path in (_slot_path(folder, number), _use_path(folder, number)):
            note = _live(path, now)
            if note is not None:
                found.append({**note, "slot": number})
    return found


def describe(folder: Path, total: int, need: int, ahead: int, remaining_wait: float, now: float | None = None) -> str:
    """等待提示：要几个、前面排几个、谁占着、谁借着、各自跑了多久、预计还要多久。"""
    now = time.time() if now is None else now
    place = t("test_evidence.queueAhead", count=ahead) if ahead else ""
    head = t("test_slots.waiting", need=need, total=total, place=place)
    if math.isfinite(remaining_wait):
        head += t("test_slots.waitLimit", minutes=max(1, round(remaining_wait / 60)))
    lines = [head]
    found = holders(folder, total, now)
    for note in found:
        fields = {"slot": note["slot"], "scope": note.get("scope") or "?", "pid": note["pid"],
                  "root": note.get("root") or "?", "since": note.get("started_at") or "?",
                  "minutes": max(0, int((now - float(note["created"])) // 60))}
        key = ("gated" if note.get("gate") else "reserved" if note.get("waiting") else "borrowed"
               if note.get("borrowed") else "priority" if note.get("priority") else "holder")
        line = t(f"test_slots.{key}", **fields)
        left = remaining(note, now)
        if left is not None:
            line += t("test_slots.estimateLeft", minutes=math.ceil(left / 60))
        lines.append("  " + line)
    if not found:
        lines.append("  " + t("test_slots.holdersUnknown"))
    return "\n".join(lines)


def _wait(folder: Path, total: int, need: int, estimate: float | None, ticket: Path, wait_seconds: float,
          report_seconds: float, note: dict, owned: list[FileLock], used: list[FileLock],
          borrowed: list[FileLock]) -> None:
    anchor = folder / "slots.lock"
    deadline = time.monotonic() + max(wait_seconds, 0)
    next_report = time.monotonic()
    while True:
        ahead = test_evidence.tickets_ahead(anchor, ticket.name)
        if not ahead:
            _take(folder, total, need, owned, note)
            if len(owned) == need and _use(folder, owned, used):
                return
        elif need == 1 and estimate is not None:
            lock = _borrow(folder, total, ahead, estimate, note)
            if lock is not None:
                borrowed.append(lock)
                return
        remaining_wait = deadline - time.monotonic()
        if remaining_wait <= 0:
            raise SlotTimeout(t("test_slots.timedOut", minutes=f"{wait_seconds / 60:g}"))
        if time.monotonic() >= next_report:
            print(describe(folder, total, need, len(ahead), remaining_wait), file=sys.stderr, flush=True)
            next_report = time.monotonic() + report_seconds
        time.sleep(min(POLL_SECONDS, remaining_wait))


def _release(owned: list[FileLock], used: list[FileLock], borrowed: list[FileLock]) -> None:
    """先删记录再放锁：等待者看到没有活记录的名额只会当作估不出，不会据旧记录回填。"""
    for lock in (*borrowed, *owned):
        test_evidence.holder_path(Path(lock.lock_file)).unlink(missing_ok=True)
    for lock in (*reversed(borrowed), *reversed(used), *reversed(owned)):
        lock.release()


@contextmanager
def held(need: int, *, total: int, scope: str, root: str, folder: Path | None = None,
         wait_seconds: float = WAIT_SECONDS, report_seconds: float = REPORT_SECONDS,
         estimate: float | None = None, gate=None, priority: bool = False):
    """按到达先后排队取 `need` 个名额，持有期间把本进程 pid 写进 `HELD_VARIABLE`。

    `estimate` 是本次运行的预计墙钟秒数：写进记录供后面的回填判断，只要 1 个名额时也用来判断自己能否回填。
    `gate` 是凑齐名额后、开跑前要拿的锁（全量锁）：等它时只占归属，不占使用锁。
    `priority` 只给持全量锁的集成补验：不排队，直接取空着的使用锁。"""
    folder = slot_dir() if folder is None else folder
    folder.mkdir(parents=True, exist_ok=True)
    need = max(1, min(need, total))
    owned: list[FileLock] = []
    used: list[FileLock] = []
    borrowed: list[FileLock] = []
    note = {key: value for key, value in _note(scope, root).items() if key != "created"}
    try:
        with ExitStack() as gates:
            if priority:
                borrowed.extend(_priority(folder, total, need, wait_seconds, report_seconds, note))
            else:
                ticket = test_evidence.take_ticket(folder / "slots.lock", scope=scope, root=root, need=need,
                                                   estimate=estimate)
                try:
                    _wait(folder, total, need, estimate, ticket, wait_seconds, report_seconds, note,
                          owned, used, borrowed)
                finally:
                    test_evidence.drop_ticket(ticket)
            if gate is not None and owned:
                # 借用者已归还；放回使用锁再去排全量锁，持锁的集成补验才能用这几个空着的名额。
                _drop(used)
                waiting = {**note, "created": time.time(), "waiting": True, "need": need, "gate": True}
                for lock in owned:
                    _write(Path(lock.lock_file), waiting)
                gates.enter_context(gate())
                while not _use(folder, owned, used):
                    time.sleep(POLL_SECONDS)
            # 开始时刻记取到名额的那一刻，等待者看到的「已运行」不含它自己排队的时间。
            if owned:
                running = {**_note(scope, root), "estimate": estimate}
                for lock in owned:
                    _write(Path(lock.lock_file), running)
            previous = os.environ.get(HELD_VARIABLE)
            os.environ[HELD_VARIABLE] = str(os.getpid())
            try:
                yield sorted(_number(lock) for lock in (borrowed or owned))
            finally:
                if previous is None:
                    os.environ.pop(HELD_VARIABLE, None)
                else:
                    os.environ[HELD_VARIABLE] = previous
    finally:
        _release(owned, used, borrowed)
