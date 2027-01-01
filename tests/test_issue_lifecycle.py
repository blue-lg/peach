"""Issue 到期关闭与发版处理的判定；GitHub 读写换成假对象，只验证脚本给出的动作。"""
from __future__ import annotations

from datetime import datetime, timezone
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))
from scripts import issue_lifecycle as lifecycle  # noqa: E402

NOW = datetime(2026, 12, 5, tzinfo=timezone.utc)


def issue(number=7, labels=(lifecycle.VERIFICATION,), author="reporter", association="NONE", **changes):
    return {"number": number, "title": f"issue {number}", "state": "open", "user": {"login": author},
            "author_association": association, "labels": [{"name": name} for name in labels], **changes}


def labeled(label, when):
    return {"event": "labeled", "label": {"name": label}, "created_at": when}


def commented(login, when):
    return {"event": "commented", "user": {"login": login}, "created_at": when}


class ExpireTests(unittest.TestCase):
    def test_待验证满21天且作者未回复时说明后以完成关闭并去掉标签(self):
        events = [labeled(lifecycle.VERIFICATION, "2026-11-13T00:00:00Z"), commented("maintainer", "2026-11-20T00:00:00Z")]
        plan = lifecycle.expire_plan(issue(), events, lifecycle.VERIFICATION, NOW)
        self.assertEqual([action for action, _ in plan.steps], ["comment", "remove_label", "close"])
        self.assertEqual(plan.steps[1:], [("remove_label", lifecycle.VERIFICATION), ("close", "completed")])
        comment = plan.steps[0][1]
        self.assertIn("21 days", comment)
        self.assertIn("满 21 天", comment)
        self.assertLess(comment.index("21 days"), comment.index("满 21 天"))
        # 外部作者重开不了维护者关闭的 issue，说明只请对方回复。
        self.assertIn("reply here", comment)
        self.assertNotIn("reopen", comment.casefold())
        self.assertNotIn("重新打开", comment)

    def test_待补信息满30天以不计划关闭不满不动(self):
        info = issue(labels=(lifecycle.NEEDS_INFO,))
        due = lifecycle.expire_plan(info, [labeled(lifecycle.NEEDS_INFO, "2026-11-05T00:00:00Z")], lifecycle.NEEDS_INFO, NOW)
        self.assertEqual(due.steps[-1], ("close", "not_planned"))
        self.assertIn("30", due.steps[0][1])
        early = lifecycle.expire_plan(info, [labeled(lifecycle.NEEDS_INFO, "2026-11-06T00:00:01Z")], lifecycle.NEEDS_INFO, NOW)
        self.assertIsNone(early)

    def test_计时从最近一次加标签算起(self):
        events = [labeled(lifecycle.VERIFICATION, "2026-10-01T00:00:00Z"),
                  labeled(lifecycle.VERIFICATION, "2026-11-20T00:00:00Z")]
        self.assertIsNone(lifecycle.expire_plan(issue(), events, lifecycle.VERIFICATION, NOW))

    def test_作者在加标签后评论过就交给人处理(self):
        events = [commented("reporter", "2026-10-01T00:00:00Z"), labeled(lifecycle.VERIFICATION, "2026-11-01T00:00:00Z"),
                  commented("reporter", "2026-11-02T00:00:00Z")]
        self.assertIsNone(lifecycle.expire_plan(issue(), events, lifecycle.VERIFICATION, NOW))
        self.assertIsNotNone(lifecycle.expire_plan(issue(), events[:2], lifecycle.VERIFICATION, NOW))

    def test_豁免标签找不到起点和已关闭的不处理(self):
        events = [labeled(lifecycle.VERIFICATION, "2026-10-01T00:00:00Z")]
        keep = issue(labels=(lifecycle.VERIFICATION, lifecycle.KEEP_OPEN))
        for subject, timeline in ((keep, events), (issue(), []), (issue(state="closed"), events),
                                  (issue(pull_request={"url": "x"}), events)):
            with self.subTest(subject=subject):
                self.assertIsNone(lifecycle.expire_plan(subject, timeline, lifecycle.VERIFICATION, NOW))

    def test_预演只读不写(self):
        github = lifecycle.GitHub("peach-mitao/peach", dry_run=True)
        timelines = {7: [labeled(lifecycle.VERIFICATION, "2026-10-01T00:00:00Z")],
                     8: [labeled(lifecycle.NEEDS_INFO, "2026-10-01T00:00:00Z")]}
        with mock.patch.object(github, "labeled_issues", side_effect=lambda label: {
                lifecycle.VERIFICATION: [issue(7)], lifecycle.NEEDS_INFO: [issue(8, labels=(lifecycle.NEEDS_INFO,))]}[label]), \
                mock.patch.object(github, "timeline", side_effect=timelines.get), \
                mock.patch.object(lifecycle, "gh") as gh:
            plans = lifecycle.run_expire(github, NOW)
        self.assertEqual([(plan.number, plan.steps[-1]) for plan in plans],
                         [(7, ("close", "completed")), (8, ("close", "not_planned"))])
        gh.assert_not_called()

    def test_执行时按顺序评论去标签再关闭(self):
        github = lifecycle.GitHub("peach-mitao/peach", dry_run=False)
        plan = lifecycle.Plan(7, "t", "r", [("comment", "hi"), ("remove_label", lifecycle.VERIFICATION),
                                            ("add_label", lifecycle.VERIFICATION), ("close", "completed")])
        with mock.patch.object(lifecycle, "gh") as gh:
            github.apply(plan)
        base = "repos/peach-mitao/peach/issues/7"
        self.assertEqual(gh.call_args_list, [
            mock.call("api", f"{base}/comments", "--method", "POST", payload={"body": "hi"}),
            mock.call("api", f"{base}/labels/status%3Aneeds-verification", "--method", "DELETE"),
            mock.call("api", f"{base}/labels", "--method", "POST", payload={"labels": [lifecycle.VERIFICATION]}),
            mock.call("api", base, "--method", "PATCH", payload={"state": "closed", "state_reason": "completed"}),
        ])


class ReleaseTests(unittest.TestCase):
    URL = "https://github.com/peach-mitao/peach/releases/tag/v0.65.0"

    def test_只认独立成行的本仓库完成标记(self):
        messages = [
            "Merge branch 'agent/x' (#30)\n\nCompletes #12\nCompletes: #13, #14\nRefs #21\n",
            "fix: x\n\nCompletes peach-mitao/peach#15\nCompletes peach-mitao/peach-roadmap#16\ncompletes other/repo#17\n",
            "docs: 提到 #18 但不是关联行，Completes #22 也不在行首\n  Completes #19\nIncompletes #20\nComplete #23\n",
        ]
        self.assertEqual(lifecycle.completed_refs(messages, "peach-mitao/peach"), [12, 13, 14, 15, 19])

    def test_上一个已发布版本按发布时间取并跳过草稿(self):
        releases = [{"tag_name": "v0.63.0", "published_at": "2026-11-27T00:00:00Z"},
                    {"tag_name": "v0.65.0", "published_at": "2026-12-05T00:00:00Z"},
                    {"tag_name": "v0.64.1", "draft": True, "published_at": None},
                    {"tag_name": "v0.64.0", "published_at": "2026-11-30T00:00:00Z"}]
        self.assertEqual(lifecycle.previous_release(releases, "v0.65.0"), "v0.64.0")
        self.assertIsNone(lifecycle.previous_release(releases, "v0.63.0"))
        self.assertIsNone(lifecycle.previous_release(releases, "v0.66.0"))

    def test_维护者的问题评论已发布后以完成关闭(self):
        plan = lifecycle.release_plan(issue(association="OWNER", labels=()), [], "v0.65.0", self.URL)
        self.assertEqual([action for action, _ in plan.steps], ["comment", "close"])
        self.assertEqual(plan.steps[-1], ("close", "completed"))
        self.assertIn(f"[v0.65.0]({self.URL})", plan.steps[0][1])
        self.assertIn("已在", plan.steps[0][1])

    def test_外部问题加待验证标签并请对方升级确认(self):
        plan = lifecycle.release_plan(issue(labels=(lifecycle.NEEDS_INFO,)), [], "v0.65.0", self.URL)
        self.assertEqual([step for step in plan.steps if step[0] != "comment"],
                         [("remove_label", lifecycle.NEEDS_INFO), ("add_label", lifecycle.VERIFICATION)])
        self.assertNotIn("close", [action for action, _ in plan.steps])
        self.assertIn("请升级后确认", plan.steps[-1][1])
        relabel = lifecycle.release_plan(issue(), [], "v0.65.0", self.URL)
        self.assertEqual(relabel.steps[:2], [("remove_label", lifecycle.VERIFICATION),
                                             ("add_label", lifecycle.VERIFICATION)])

    def test_同一版本重复触发不重复处理(self):
        first = lifecycle.release_plan(issue(), [], "v0.65.0", self.URL)
        comments = [{"body": first.steps[-1][1]}]
        self.assertIsNone(lifecycle.release_plan(issue(), comments, "v0.65.0", self.URL))
        self.assertIsNotNone(lifecycle.release_plan(issue(), comments, "v0.66.0", self.URL))

    def test_发版只处理仍开放的被引用问题(self):
        github = lifecycle.GitHub("peach-mitao/peach", dry_run=True)
        releases = [{"tag_name": "v0.64.0", "published_at": "2026-11-30T00:00:00Z", "html_url": "u4"},
                    {"tag_name": "v0.65.0", "published_at": "2026-12-05T00:00:00Z", "html_url": self.URL}]
        issues = {12: issue(12, labels=()), 13: issue(13, state="closed"),
                  14: issue(14, association="MEMBER", labels=()), 15: issue(15, pull_request={"url": "x"})}
        with mock.patch.object(github, "releases", return_value=releases), \
                mock.patch.object(github, "issue", side_effect=issues.get), \
                mock.patch.object(github, "comments", return_value=[]), \
                mock.patch.object(lifecycle, "commit_messages", return_value=["x\n\nCompletes #12\nCompletes #13\nCompletes #14\nCompletes #15\nRefs #16"]) as log, \
                mock.patch.object(lifecycle, "gh") as gh:
            summary, plans = lifecycle.run_release(github, "v0.65.0")
        log.assert_called_once_with("v0.64.0", "v0.65.0")
        self.assertEqual(summary["completes"], [12, 13, 14, 15])
        self.assertEqual([(plan.number, plan.reason) for plan in plans], [(12, "external"), (14, "maintainer")])
        gh.assert_not_called()

    def test_标签还没有发布时不处理(self):
        github = lifecycle.GitHub("peach-mitao/peach", dry_run=True)
        releases = [{"tag_name": "v0.64.0", "published_at": "2026-11-30T00:00:00Z", "html_url": "u4"}]
        with mock.patch.object(github, "releases", return_value=releases), \
                mock.patch.object(lifecycle, "commit_messages") as log:
            summary, plans = lifecycle.run_release(github, "v0.65.0")
        self.assertEqual((summary["published"], plans), (False, []))
        log.assert_not_called()


if __name__ == "__main__":
    unittest.main()
