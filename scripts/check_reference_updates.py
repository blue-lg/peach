#!/usr/bin/env python3
"""检查登记的参考来源有没有变化，仓库里不存第三方原文（ADR-0186）。

每个来源按 `cadence` 分档：`weekly` 是 Peach 代码直接消费或逐字复制的上游，随每周
Dependabot 接管一起查；`monthly` 是设计准则与算法参考；`quarterly` 是同类产品 README，
留给成轮调研；`manual` 只在 `--source` 点名时查。`volatile` 标记每次取回字节都不同的
网页，这类来源只认 Git revision。`pins` 是按 40 位 sha 钉在清单里的运行依赖，
Dependabot 推不动，由这里报出上游是否前移。

登记只记哈希、revision、许可和我们自己写的说明。逐行对照用的原文缓存在本机 Peach
数据目录的 `state/reference-snapshots/`，不进 Git；缓存只在内容与登记哈希一致时当作旧文。
GitHub 来源的 revision 前移时，顺带核对新 revision 的许可文件。作者要求退出的来源标
`opted_out`，巡检、发版检查和 `accept` 都跳过，也不许同一仓库再登记成跟踪来源。
"""

from __future__ import annotations

import argparse
import datetime as dt
import difflib
import hashlib
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path
from typing import Callable


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'src'))
from peach.interface_text import dev as t
from peach.user_agent import USER_AGENT
DEFAULT_REGISTRY = ROOT / "docs" / "reference-sources.json"
CADENCES = ("weekly", "monthly", "quarterly", "manual")
#: 数据目录下的本机原文缓存；不进 Git，也不随任何制品分发。
CACHE_PARTS = ("state", "reference-snapshots")
SOURCE_ID = re.compile(r"[a-z0-9][a-z0-9.-]*")
SHA256 = re.compile(r"[0-9a-f]{64}")
GIT_SHA = re.compile(r"[0-9a-f]{40}")
GITHUB_REPO = re.compile(
    r"https://(?:github\.com|raw\.githubusercontent\.com)/([^/]+)/([^/#?]+)", re.IGNORECASE)
#: SPDX 的两个特殊值：NONE 是来源没有声明许可，NOASSERTION 是许可无法核实。
LICENSE_UNDECLARED = "NONE"
LICENSE_UNKNOWN = "NOASSERTION"
ACTIVE_FIELDS = {"id", "cadence", "name", "url", "checked_on", "sha256", "git", "volatile",
                 "note", "license", "role", "consumers"}
OPTED_OUT_FIELDS = {"id", "name", "url", "opted_out"}

LicenseResolver = Callable[[str, str], "dict | None"]


def sha256_bytes(content: bytes) -> str:
    return hashlib.sha256(content).hexdigest()


def load_registry(path: Path = DEFAULT_REGISTRY) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def fetch_bytes(url: str, *, timeout: float = 20.0) -> bytes:
    request = urllib.request.Request(
        url,
        headers={
            "Accept": "text/markdown,text/plain;q=0.9,*/*;q=0.1",
            "User-Agent": USER_AGENT,
        },
    )
    from peach.peach_proxy import read_url
    return read_url(request.full_url, headers=dict(request.header_items()), timeout=timeout)


def github_repo(value: str | None) -> str | None:
    """`owner/repo`，统一小写；不是 GitHub 地址时返回 None。"""
    match = GITHUB_REPO.match(value or "")
    if not match:
        return None
    return f"{match.group(1)}/{match.group(2).removesuffix('.git')}".lower()


def source_repo(source: dict) -> str | None:
    return github_repo((source.get("git") or {}).get("repository")) or github_repo(source.get("url"))


def fetch_license(repo: str, revision: str, *, timeout: float = 20.0) -> dict | None:
    """该 revision 上 GitHub 识别出的许可文件；仓库没有许可文件时返回 None。

    匿名调用官方接口，不携带本机账号凭据。只在 revision 前移时调用：同一个提交上的
    许可文件不会变，没前移就不必再问。
    """
    from peach.peach_proxy import read_url
    import httpx
    try:
        body = read_url(f"https://api.github.com/repos/{repo}/license?ref={revision}",
                        headers={"Accept": "application/vnd.github+json", "User-Agent": USER_AGENT},
                        timeout=timeout)
    except OSError as error:
        cause = error.__cause__
        if isinstance(cause, httpx.HTTPStatusError) and cause.response.status_code == 404:
            return None
        raise
    data = json.loads(body)
    return {"path": data["path"], "blob": data["sha"],
            "spdx": (data.get("license") or {}).get("spdx_id")}


def default_cache_dir() -> Path | None:
    """本机 Peach 数据目录下的原文缓存；没配置数据目录的机器没有缓存。"""
    from peach.settings_file import discover_data_root
    data_root, found = discover_data_root(ROOT)
    return data_root.joinpath(*CACHE_PARTS) if found else None


def cached_baseline(cache_dir: Path | None, source: dict) -> bytes | None:
    """哈希与登记一致的缓存原文；没有、过期或损坏都当作没有。"""
    if cache_dir is None or not source.get("sha256"):
        return None
    path = cache_dir / source["id"]
    if not path.is_file():
        return None
    content = path.read_bytes()
    return content if sha256_bytes(content) == source["sha256"] else None


def write_cache(cache_dir: Path | None, source_id: str, content: bytes) -> bool:
    if cache_dir is None:
        return False
    cache_dir.mkdir(parents=True, exist_ok=True)
    (cache_dir / source_id).write_bytes(content)
    return True


def resolve_git_revision(source: dict, *, timeout: float = 20.0) -> str | None:
    git = source.get("git")
    if not git:
        return None
    return ls_remote(source["id"], git["repository"], git["ref"], timeout=timeout)


def ls_remote(label: str, repository: str, ref: str, *, timeout: float = 20.0) -> str:
    result = subprocess.run(
        ["git", "ls-remote", repository, ref],
        check=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="strict",
        timeout=timeout,
    )
    lines = result.stdout.strip().splitlines()
    if len(lines) != 1:
        raise RuntimeError(t("check_reference_updates.refNotUnique", label=label, ref=ref))
    return lines[0].split()[0]


def pinned_revision(root: Path, pin: dict) -> str:
    """清单里钉住的那个 40 位 sha；找不到或不止一个都算登记错误。"""
    web = pin["repository"].removesuffix(".git")
    pattern = re.escape(web) + r"@([0-9a-f]{40})\b"
    found = set(re.findall(pattern, (root / pin["manifest"]).read_text(encoding="utf-8")))
    if len(found) != 1:
        raise ValueError(t("check_reference_updates.pinCount", id=pin['id'], manifest=pin['manifest'], count=len(found)))
    return found.pop()


def inspect_pin(
    root: Path,
    pin: dict,
    *,
    revision_resolver: Callable[[dict], str] = lambda pin: ls_remote(
        pin["id"], pin["repository"], pin["ref"]
    ),
) -> dict:
    pinned = pinned_revision(root, pin)
    live = revision_resolver(pin)
    return {
        "id": pin["id"],
        "changed": pinned != live,
        "pinned_revision": pinned,
        "live_revision": live,
        "compare": f"{pin['repository'].removesuffix('.git')}/compare/{pinned}...{live}",
    }


def is_opted_out(source: dict) -> bool:
    return "opted_out" in source


def _validate_license(source: dict) -> list[str]:
    source_id = source.get("id", "<missing>")
    license_ = source.get("license")
    if not isinstance(license_, dict) or not str(license_.get("id") or "").strip():
        return [t("check_reference_updates.licenseMissing", id=source_id)]
    if "file" not in license_:
        if source.get("git") and source_repo(source) and license_["id"] != LICENSE_UNKNOWN:
            return [t("check_reference_updates.licenseFileMissing", id=source_id)]
        return []
    file = license_["file"]
    if file is None:
        # 没有许可文件却写了具体许可（例如只在 README 里声明），须在 note 里写明依据。
        declared = license_["id"] in {LICENSE_UNDECLARED, LICENSE_UNKNOWN} or license_.get("note")
        return [] if declared else [
            t("check_reference_updates.licenseFileMissing", id=source_id)]
    if not isinstance(file, dict) or not file.get("path") or not GIT_SHA.fullmatch(file.get("blob") or ""):
        return [t("check_reference_updates.licenseFileInvalid", id=source_id)]
    return []


def _validate_evidence(root: Path, source: dict) -> list[str]:
    """证据字段：不存原文，note 指向我们自己的笔记，sha256 合法且与 volatile、cadence 相容。"""
    source_id = source.get("id", "<missing>")
    problems: list[str] = []
    if "snapshot" in source:
        problems.append(t("check_reference_updates.snapshotField", id=source_id))
    note = source.get("note")
    if note is not None and not (root / note).is_file():
        problems.append(t("check_reference_updates.noteMissing", id=source_id, path=note))
    sha = source.get("sha256")
    if sha is not None and not SHA256.fullmatch(sha):
        problems.append(t("check_reference_updates.badSha256", id=source_id))
    if source.get("volatile") and sha is not None:
        problems.append(t("check_reference_updates.volatileSha256", id=source_id))
    if not source.get("volatile") and sha is None and source.get("cadence") != "manual":
        problems.append(t("check_reference_updates.baselineMissing", id=source_id))
    return problems


def validate_registry(root: Path, registry: dict) -> list[str]:
    problems: list[str] = []
    seen: set[str] = set()
    sources = registry.get("sources", [])
    opted_out = {source_repo(source) or source.get("url"): source.get("id")
                 for source in sources if is_opted_out(source)}
    for source in sources:
        source_id = source.get("id", "<missing>")
        if source_id in seen:
            problems.append(t("check_reference_updates.duplicateId", id=source_id))
        seen.add(source_id)
        if not SOURCE_ID.fullmatch(source_id):
            problems.append(t("check_reference_updates.badId", id=source_id))
        if is_opted_out(source):
            extra = sorted(set(source) - OPTED_OUT_FIELDS)
            if extra or not source.get("url"):
                problems.append(t("check_reference_updates.optedOutFields", id=source_id, fields=extra))
            continue
        if extra := sorted(set(source) - ACTIVE_FIELDS):
            problems.append(t("check_reference_updates.unknownFields", id=source_id, fields=extra))
        problems.extend(_validate_evidence(root, source))
        git = source.get("git")
        if git and len(git.get("revision", "")) != 40:
            problems.append(t("check_reference_updates.revisionNotFull", id=source_id))
        if source.get("cadence") not in CADENCES:
            problems.append(t("check_reference_updates.badCadence", id=source_id,
                                  cadences=list(CADENCES)))
        if source.get("volatile") and not git and source.get("cadence") != "manual":
            problems.append(t("check_reference_updates.volatileManual", id=source_id))
        problems.extend(_validate_license(source))
        repo = source_repo(source) or source.get("url")
        if repo in opted_out:
            problems.append(t("check_reference_updates.optedOutRepo", id=source_id,
                              opted_out=opted_out[repo]))
    for pin in registry.get("pins", []):
        if pin.get("cadence") not in CADENCES:
            problems.append(t("check_reference_updates.badCadence", id=pin.get('id'),
                                  cadences=list(CADENCES)))
        try:
            pinned_revision(root, pin)
        except (OSError, KeyError, ValueError) as exc:
            problems.append(t("check_reference_updates.pinInvalid", error=exc))
    return problems


def unified_diff(source: dict, old: bytes, new: bytes) -> str:
    old_lines = old.decode("utf-8", errors="replace").splitlines(keepends=True)
    new_lines = new.decode("utf-8", errors="replace").splitlines(keepends=True)
    return "".join(
        difflib.unified_diff(
            old_lines,
            new_lines,
            fromfile=f"{source['id']}@locked",
            tofile=f"{source['id']}@live",
        )
    )


def compare_url(source: dict, old: str | None, new: str | None) -> str | None:
    repo = source_repo(source)
    if not repo or not old or not new or old == new:
        return None
    return f"https://github.com/{repo}/compare/{old}...{new}"


def inspect_source(
    root: Path,
    source: dict,
    *,
    fetcher: Callable[[str], bytes] = fetch_bytes,
    revision_resolver: Callable[[dict], str | None] = resolve_git_revision,
    license_resolver: LicenseResolver = fetch_license,
    cache_dir: Path | None = None,
) -> dict:
    """比较线上与登记；只读仓库，线上与登记一致时把原文补进本机缓存。"""
    live_revision = revision_resolver(source)
    locked_revision = (source.get("git") or {}).get("revision")
    revision_moved = live_revision != locked_revision
    url = source["url"]
    live_url = url
    baseline = cached_baseline(cache_dir, source)
    # 内容没变、仓库往前走了，不算这份证据有更新；每次取回都不同的网页反过来只认 revision。
    if source.get("volatile") and live_revision is not None:
        if locked_revision and url.startswith("https://github.com/"):
            live_url = url.replace(f"/blob/{locked_revision}/", f"/blob/{live_revision}/", 1)
        live = None
        live_sha = None
        changed = revision_moved
    else:
        if locked_revision and live_revision and url.startswith("https://raw.githubusercontent.com/"):
            live_url = url.replace(f"/{locked_revision}/", f"/{live_revision}/", 1)
        live = fetcher(live_url)
        live_sha = sha256_bytes(live)
        # 没登记基线（手工笔记类来源）时每次都要人工对照。
        changed = bool(source.get("volatile")) or live_sha != source.get("sha256")
        if not changed and baseline is None:
            write_cache(cache_dir, source["id"], live)
    recorded_license = source.get("license") or {}
    live_license = recorded_license.get("file")
    license_changed = False
    repo = source_repo(source)
    if revision_moved and repo and live_revision is not None:
        found = license_resolver(repo, live_revision)
        live_license = None if found is None else {"path": found["path"], "blob": found["blob"]}
        license_changed = live_license != recorded_license.get("file")
        changed = changed or license_changed
    return {
        "id": source["id"],
        "changed": changed,
        "revision_moved": revision_moved,
        "pinned_sha256": source.get("sha256"),
        "live_sha256": live_sha,
        "pinned_revision": locked_revision,
        "live_revision": live_revision,
        "live_url": live_url,
        "compare": compare_url(source, locked_revision, live_revision),
        "license": recorded_license.get("id"),
        "license_changed": license_changed,
        "live_license_file": live_license,
        "baseline": "cache" if baseline is not None else None,
        "diff": unified_diff(source, baseline, live) if changed and baseline is not None and live is not None else "",
        "live": live,
    }


def selected_sources(
    registry: dict, source_id: str | None, cadence: str | None = None, *, key: str = "sources"
) -> list[dict]:
    """点名优先；否则按档位取，不给档位就取 manual 以外的全部。作者退出的一律不取。"""
    sources = [source for source in registry.get(key, []) if not is_opted_out(source)]
    if source_id is not None:
        return [source for source in sources if source.get("id") == source_id]
    if cadence is not None:
        return [source for source in sources if source.get("cadence") == cadence]
    return [source for source in sources if source.get("cadence") != "manual"]


def _reject_opted_out(registry: dict, source_id: str | None) -> None:
    for source in registry.get("sources", []):
        if source_id is not None and source.get("id") == source_id and is_opted_out(source):
            raise ValueError(t("check_reference_updates.optedOut", id=source_id,
                               issue=source["opted_out"].get("issue", "")))


def command_check(args: argparse.Namespace) -> int:
    registry_path = Path(args.registry).resolve()
    root = registry_path.parents[1]
    registry = load_registry(registry_path)
    problems = validate_registry(root, registry)
    if problems:
        for problem in problems:
            print(t("check_reference_updates.error", problem=problem), file=sys.stderr)
        return 2

    _reject_opted_out(registry, args.source)
    pins = selected_sources(registry, args.source, args.cadence, key="pins")
    sources = selected_sources(registry, args.source, args.cadence)
    if args.source is not None and not pins and not sources:
        raise ValueError(t("check_reference_updates.unknownSource", source=args.source))
    cache_dir = default_cache_dir()
    changed = False
    for pin in pins:
        result = inspect_pin(root, pin)
        if result["changed"]:
            changed = True
            print(t("check_reference_updates.pinMoved", id=result['id'], pinned=result['pinned_revision'],
                    live=result['live_revision'], compare=result['compare']))
        else:
            print(t("check_reference_updates.pinUnchanged", id=result['id'], live=result['live_revision']))
    for source in sources:
        result = inspect_source(root, source, cache_dir=cache_dir)
        if result["changed"]:
            changed = True
            print(t("check_reference_updates.sourceChanged", id=result['id'],
                    pinned=result['pinned_sha256'] or "-", live=result['live_sha256'] or "-"))
            if result["pinned_revision"] is not None:
                print(f"  revision {result['pinned_revision']} -> {result['live_revision']}")
            if result["compare"]:
                print(t("check_reference_updates.compare", url=result["compare"]))
            if result["license_changed"]:
                print(t("check_reference_updates.licenseChanged", license=result["license"],
                        file=json.dumps(result["live_license_file"], ensure_ascii=False)))
            if args.diff:
                if result["diff"]:
                    print(result["diff"], end="" if result["diff"].endswith("\n") else "\n")
                elif result["live"] is not None:
                    print(t("check_reference_updates.noBaseline"))
        else:
            suffix = ""
            if result["revision_moved"]:
                suffix = t("check_reference_updates.revisionMovedSuffix", revision=result['live_revision'])
            elif result["live_revision"] is not None:
                suffix = t("check_reference_updates.revisionSuffix", revision=result['live_revision'])
            print(t("check_reference_updates.sourceUnchanged", id=result['id'],
                    sha256=result['live_sha256'] or "-", suffix=suffix))
    return 1 if changed else 0


def command_accept(args: argparse.Namespace) -> int:
    registry_path = Path(args.registry).resolve()
    root = registry_path.parents[1]
    registry = load_registry(registry_path)
    _reject_opted_out(registry, args.source)
    selected = selected_sources(registry, args.source)
    if not selected:
        raise ValueError(t("check_reference_updates.unknownAcceptSource", source=args.source))
    source = selected[0]
    cache_dir = default_cache_dir()
    result = inspect_source(root, source, cache_dir=cache_dir)
    hashed = result["live"] is not None and not source.get("volatile")
    if hashed and result["live_sha256"] != (args.expected_sha256 or "").lower():
        print(t("check_reference_updates.sha256Mismatch"), file=sys.stderr)
        return 2
    if result["live_revision"] is not None:
        if result["live_revision"] != args.expected_revision:
            print(t("check_reference_updates.revisionMismatch"), file=sys.stderr)
            return 2
    if result["license_changed"] and not args.license:
        print(t("check_reference_updates.licenseNeeded"), file=sys.stderr)
        return 2

    if hashed:
        if not write_cache(cache_dir, source["id"], result["live"]):
            print(t("check_reference_updates.noCache"), file=sys.stderr)
        source["sha256"] = result["live_sha256"]
    source["url"] = result["live_url"]
    source["checked_on"] = dt.date.today().isoformat()
    if result["live_revision"] is not None:
        source["git"]["revision"] = result["live_revision"]
    if result["license_changed"] or args.license:
        source["license"] = {"id": args.license or source["license"]["id"],
                             "file": result["live_license_file"]}
    registry_path.write_text(
        json.dumps(registry, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n"
    )
    print(t("check_reference_updates.locked", id=source['id']))
    return 0


def parser() -> argparse.ArgumentParser:
    result = argparse.ArgumentParser(description=t("check_reference_updates.description"))
    result.add_argument("--registry", default=str(DEFAULT_REGISTRY))
    sub = result.add_subparsers(dest="command", required=True)
    check = sub.add_parser("check", help=t("check_reference_updates.helpCheck"))
    check.add_argument("--source")
    check.add_argument("--cadence", choices=CADENCES, help=t("check_reference_updates.helpCadence"))
    check.add_argument("--diff", action="store_true", help=t("check_reference_updates.helpDiff"))
    check.set_defaults(func=command_check)
    accept = sub.add_parser("accept", help=t("check_reference_updates.helpAccept"))
    accept.add_argument("--source", required=True)
    accept.add_argument("--expected-sha256")
    accept.add_argument("--expected-revision")
    accept.add_argument("--license", help=t("check_reference_updates.helpLicense"))
    accept.set_defaults(func=command_accept)
    return result


def main() -> int:
    args = parser().parse_args()
    try:
        return args.func(args)
    except (OSError, RuntimeError, subprocess.SubprocessError, ValueError) as exc:
        print(t("check_reference_updates.failed", error=exc), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
