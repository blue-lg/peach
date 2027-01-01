"""Issue 的到期关闭与发版处理，由 `.github/workflows/issue-lifecycle.yml` 调用；`--dry-run` 只打印动作。

- `expire`：`status:needs-verification` 满 21 天、`status:needs-info` 满 30 天，且这段时间里 issue 作者
  没有评论的开放 issue，留言说明后关闭（前者 Completed，后者 Not planned），并去掉该标签。计时从 timeline
  里该标签最近一次 `labeled` 事件算起；带 `status:keep-open` 的不处理。
- `release`：取本次标签与上一个已发布版本之间提交消息里独立成行的 `Completes #N`（只认本仓库），对仍开放的
  issue：作者是维护者的留言「已在该版本发布」后以 Completed 关闭；外部作者的加 `status:needs-verification`
  （已有时先去掉再加，让计时从本次发版重新开始）并请对方升级确认，交给 `expire` 计时。`Refs #N` 只做关联，
  表示部分进展，发版时不触发动作；`Completes` 也不是 GitHub 的自动关闭关键词，合入时不会关单。

判定是纯函数，GitHub 读写集中在 `GitHub` 类里。说明评论中英双语，文字在 `scripts/locales/<语言>/dev.json`。
"""
from __future__ import annotations

import argparse
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import quote

if not __package__:
    sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
    __package__ = "scripts"
SRC_DIR = Path(__file__).resolve().parents[1] / "src"
if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

from peach.interface_text import DEV_LOCALES, dev as t, text  # noqa: E402

from .issue_intake import MAINTAINERS  # noqa: E402
from .project_board import gh  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
REPOSITORY = "peach-mitao/peach"
VERIFICATION = "status:needs-verification"
NEEDS_INFO = "status:needs-info"
KEEP_OPEN = "status:keep-open"
#: 到期规则：标签、期限、关闭原因与说明评论的文字键。
EXPIRY = {
    VERIFICATION: (timedelta(days=21), "completed", "issue_lifecycle.verificationExpired"),
    NEEDS_INFO: (timedelta(days=30), "not_planned", "issue_lifecycle.infoExpired"),
}
#: 发版评论里的隐藏标记：同一版本重复触发（`release` 与 `workflow_run` 先后到达）时不重复处理。
RELEASE_MARK = "<!-- peach-issue-lifecycle: released {tag} -->"
COMPLETES_LINE = re.compile(r"^\s*completes\s*[:：]?\s+(.+)$", re.I | re.M)
REFERENCE = re.compile(r"(?<![\w/#])(?:([\w.-]+/[\w.-]+))?#(\d+)\b")


@dataclass
class Plan:
    number: int
    title: str
    reason: str
    steps: list[tuple[str, str]] = field(default_factory=list)


def bilingual(key: str, **params) -> str:
    """英文段在前、中文段在后的同一条说明。"""
    return "\n\n".join(text(f"dev:{key}", params, language, root=DEV_LOCALES) for language in ("en", "zh-CN"))


def parse_time(value: str) -> datetime:
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def label_started(events: list[dict], label: str) -> datetime | None:
    """该标签最近一次加上的时间；timeline 里没有对应的 `labeled` 事件时为 None。"""
    times = [parse_time(event["created_at"]) for event in events
             if event.get("event") == "labeled" and (event.get("label") or {}).get("name") == label]
    return max(times, default=None)


def author_replied(events: list[dict], author: str, since: datetime) -> bool:
    return any(event.get("event") == "commented" and (event.get("user") or event.get("actor") or {}).get("login") == author
               and parse_time(event["created_at"]) > since for event in events)


def labels_of(issue: dict) -> set[str]:
    return {label["name"] for label in issue.get("labels") or []}


def expire_plan(issue: dict, events: list[dict], label: str, now: datetime) -> Plan | None:
    """到期且作者没回复的 issue 给出关闭动作；豁免、未到期、作者已回复或找不到起点的返回 None。"""
    if issue.get("state") != "open" or issue.get("pull_request") or label not in labels_of(issue) \
            or KEEP_OPEN in labels_of(issue):
        return None
    limit, close_reason, notice = EXPIRY[label]
    started = label_started(events, label)
    if started is None or now - started < limit:
        return None
    if author_replied(events, (issue.get("user") or {}).get("login"), started):
        return None
    return Plan(issue["number"], issue.get("title", ""), f"{label} {(now - started).days}d",
                [("comment", bilingual(notice)), ("remove_label", label), ("close", close_reason)])


def completed_refs(messages: list[str], repository: str = REPOSITORY) -> list[int]:
    """提交消息里独立成行的 `Completes #N` / `Completes owner/repo#N`，只留本仓库的编号。"""
    found = set()
    for message in messages:
        for line in COMPLETES_LINE.findall(message):
            for repo, number in REFERENCE.findall(line):
                if not repo or repo.casefold() == repository.casefold():
                    found.add(int(number))
    return sorted(found)


def previous_release(releases: list[dict], tag: str) -> str | None:
    """`tag` 之前最近发布的版本；按发布时间排序，草稿和未发布的不算。"""
    published = sorted((release for release in releases if not release.get("draft") and release.get("published_at")),
                       key=lambda release: release["published_at"])
    current = next((release for release in published if release["tag_name"] == tag), None)
    if current is None:
        return None
    earlier = [release for release in published
               if release["published_at"] < current["published_at"] and release["tag_name"] != tag]
    return earlier[-1]["tag_name"] if earlier else None


def release_plan(issue: dict, comments: list[dict], tag: str, url: str) -> Plan | None:
    """发版时对一个被引用 issue 的处理；已关闭、PR 或本版本已处理过的返回 None。"""
    mark = RELEASE_MARK.format(tag=tag)
    if issue.get("state") != "open" or issue.get("pull_request") \
            or any(mark in (comment.get("body") or "") for comment in comments):
        return None
    if issue.get("author_association") in MAINTAINERS:
        body = bilingual("issue_lifecycle.releasedMaintainer", tag=tag, url=url)
        return Plan(issue["number"], issue.get("title", ""), "maintainer",
                    [("comment", f"{body}\n\n{mark}"), ("close", "completed")])
    body = bilingual("issue_lifecycle.releasedExternal", tag=tag, url=url)
    steps = [("remove_label", name) for name in (VERIFICATION, NEEDS_INFO) if name in labels_of(issue)]
    steps += [("add_label", VERIFICATION), ("comment", f"{body}\n\n{mark}")]
    return Plan(issue["number"], issue.get("title", ""), "external", steps)


class GitHub:
    """`gh api` 读写；`dry_run` 时只读。"""

    def __init__(self, repository: str, dry_run: bool):
        self.repository, self.dry_run = repository, dry_run

    def pages(self, endpoint: str) -> list[dict]:
        separator = "&" if "?" in endpoint else "?"
        pages = gh("api", f"repos/{self.repository}/{endpoint}{separator}per_page=100", "--paginate", "--slurp")
        return [item for page in pages or [] for item in page]

    def labeled_issues(self, label: str) -> list[dict]:
        return self.pages(f"issues?state=open&labels={quote(label, safe='')}")

    def issue(self, number: int) -> dict:
        return gh("api", f"repos/{self.repository}/issues/{number}")

    def timeline(self, number: int) -> list[dict]:
        return self.pages(f"issues/{number}/timeline")

    def comments(self, number: int) -> list[dict]:
        return self.pages(f"issues/{number}/comments")

    def releases(self) -> list[dict]:
        return self.pages("releases")

    def apply(self, plan: Plan) -> None:
        if self.dry_run:
            return
        base = f"repos/{self.repository}/issues/{plan.number}"
        for action, value in plan.steps:
            if action == "comment":
                gh("api", f"{base}/comments", "--method", "POST", payload={"body": value})
            elif action == "add_label":
                gh("api", f"{base}/labels", "--method", "POST", payload={"labels": [value]})
            elif action == "remove_label":
                gh("api", f"{base}/labels/{quote(value, safe='')}", "--method", "DELETE")
            elif action == "close":
                gh("api", base, "--method", "PATCH", payload={"state": "closed", "state_reason": value})


def commit_messages(previous: str, tag: str) -> list[str]:
    result = subprocess.run(["git", "log", "--format=%B%x00", f"refs/tags/{previous}..refs/tags/{tag}"],
                            cwd=ROOT, capture_output=True, text=True, encoding="utf-8", timeout=60, check=True)
    return [message for message in result.stdout.split("\0") if message.strip()]


def run_expire(github: GitHub, now: datetime) -> list[Plan]:
    plans = []
    for label in EXPIRY:
        for issue in github.labeled_issues(label):
            if issue.get("pull_request"):
                continue
            plan = expire_plan(issue, github.timeline(issue["number"]), label, now)
            if plan:
                github.apply(plan)
                plans.append(plan)
    return plans


def run_release(github: GitHub, tag: str) -> tuple[dict, list[Plan]]:
    releases = github.releases()
    current = next((release for release in releases
                    if release["tag_name"] == tag and not release.get("draft") and release.get("published_at")), None)
    previous = previous_release(releases, tag)
    summary = {"tag": tag, "previous": previous, "published": current is not None, "completes": []}
    if current is None or previous is None:
        return summary, []
    summary["completes"] = completed_refs(commit_messages(previous, tag), github.repository)
    plans = []
    for number in summary["completes"]:
        issue = github.issue(number)
        if issue.get("state") != "open" or issue.get("pull_request"):
            continue
        plan = release_plan(issue, github.comments(number), tag, current["html_url"])
        if plan:
            github.apply(plan)
            plans.append(plan)
    return summary, plans


def report(plans: list[Plan], dry_run: bool, **extra) -> str:
    return json.dumps({"dry_run": dry_run, **extra, "issues": [
        {"number": plan.number, "title": plan.title, "reason": plan.reason,
         "steps": [action if action == "comment" else f"{action} {value}" for action, value in plan.steps]}
        for plan in plans]}, ensure_ascii=False, indent=2)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=t("issue_lifecycle.description"))
    parser.add_argument("--repo", default=os.environ.get("GH_REPO") or REPOSITORY, help=t("issue_lifecycle.repoHelp"))
    parser.add_argument("--dry-run", action="store_true", help=t("issue_lifecycle.dryRunHelp"))
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("expire", help=t("issue_lifecycle.expireHelp"))
    release = commands.add_parser("release", help=t("issue_lifecycle.releaseHelp"))
    release.add_argument("--tag", required=True, help=t("issue_lifecycle.tagHelp"))
    args = parser.parse_args(argv)
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    github = GitHub(args.repo, args.dry_run)
    if args.command == "expire":
        print(report(run_expire(github, datetime.now(timezone.utc)), args.dry_run))
    else:
        summary, plans = run_release(github, args.tag)
        print(report(plans, args.dry_run, **summary))
    return 0


if __name__ == "__main__":
    sys.exit(main())
