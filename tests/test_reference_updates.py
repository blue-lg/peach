import importlib.util
import sys
import tempfile
import unittest
from unittest import mock
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def load_checker():
    path = ROOT / "scripts" / "check_reference_updates.py"
    spec = importlib.util.spec_from_file_location("check_reference_updates", path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


class ReleaseReviewTests(unittest.TestCase):
    def test_supplied_body_keeps_provenance_and_does_not_hide_other_network_failures(self):
        from scripts import release_review as review
        inspect_source = review.references.inspect_source
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            cache = root / "cache"
            body = root / "provided.js"
            body.write_bytes(b"current public script")
            source = {"id": "provided", "cadence": "monthly", "license": {"id": "MIT"},
                      "url": "https://example.invalid/current.js",
                      "sha256": review.references.sha256_bytes(b"protocol notes")}
            registry = {"pins": [], "sources": [source, {**source, "id": "unavailable"}]}

            def inspect(root, source, **kwargs):
                if source["id"] == "unavailable":
                    raise OSError("network unavailable")
                return inspect_source(root, source, **kwargs)

            def run(args, _root, **kwargs):
                return "[]" if args[0] in {"npm", "gh"} else "head"

            with mock.patch.object(review.references, "load_registry", return_value=registry), \
                    mock.patch.object(review.references, "inspect_source", side_effect=inspect), \
                    mock.patch.object(review.references, "default_cache_dir", return_value=cache), \
                    mock.patch.object(review, "run", side_effect=run):
                report = review.collect(root, "owner/repo", reference_evidence={"provided": body})
            results = {item["id"]: item for item in report["checks"]}
            result = results["provided"]["result"]
            self.assertEqual(results["provided"]["status"], "已取得")
            self.assertEqual(result["live_sha256"], review.references.sha256_bytes(body.read_bytes()))
            self.assertEqual(result["provenance"]["channel"], "用户手动提供")
            self.assertEqual(result["provenance"]["direct_fetch"], "未取得")
            self.assertTrue(result["changed"])
            self.assertFalse(cache.exists(), "不一致的正文不能写进本机缓存")
            self.assertEqual(results["unavailable"]["status"], "未取得")
            self.assertFalse(report["complete"])
            with mock.patch.object(review.references, "load_registry", return_value=registry), \
                    self.assertRaisesRegex(ValueError, "未对应"):
                review.collect(root, "owner/repo", reference_evidence={"unknown": body})

    def test_supplied_body_arguments_reject_duplicates_and_missing_files(self):
        from scripts import release_review as review
        with tempfile.TemporaryDirectory() as temp:
            body = Path(temp).resolve() / "provided.js"
            body.write_bytes(b"public script")
            self.assertEqual(review.local_reference_files([f"source={body}"]), {"source": body})
            for values in (["source"], [f"source={body}", f"source={body}"]):
                with self.assertRaises(ValueError):
                    review.local_reference_files(values)
            with self.assertRaises(OSError):
                review.local_reference_files([f"source={body.parent / 'missing'}"])

    def test_public_review_paginates_dependabot_without_account_credentials(self):
        from scripts import release_review as review
        item = {"number": 3, "title": "更新", "html_url": "url", "user": {"login": "dependabot[bot]"}}
        with mock.patch.object(review, "public_github_api", side_effect=[[item] * 100, []]) as api:
            self.assertEqual(len(review.public_dependabot("owner/repo")), 100)
        self.assertEqual(api.call_count, 2)
        with mock.patch.object(review, "public_github_api", side_effect=OSError("network unavailable")), \
                self.assertRaises(OSError):
            review.public_dependabot("owner/repo")

    def test_network_failure_keeps_later_checks_and_records_missing_evidence(self):
        from scripts import release_review as review
        registry = {"pins": [], "sources": [
            {"id": "first", "cadence": "weekly"},
            {"id": "second", "cadence": "quarterly"},
            {"id": "manual", "cadence": "manual"},
        ]}

        def run(args, root, **kwargs):
            if args[0] == "git":
                return "head"
            if args[0] == "gh":
                return '[[{"number": 3, "title": "更新", "html_url": "url", "user": {"login": "dependabot[bot]"}}]]'
            if args[0] == "npm":
                self.assertEqual(kwargs["allowed"], (0, 1))
                return "{}"
            return "locked tree"

        with mock.patch.object(review.references, "load_registry", return_value=registry), \
                mock.patch.object(review.references, "validate_registry", return_value=[]), \
                mock.patch.object(review.references, "default_cache_dir", return_value=None), \
                mock.patch.object(review, "run", side_effect=run), \
                mock.patch.object(review.references, "inspect_source", side_effect=[
                    OSError("network unavailable"), {"changed": True, "live": b"evidence"}
                ]) as inspect:
            report = review.collect(ROOT, "owner/repo")
        self.assertFalse(report["complete"])
        self.assertEqual(inspect.call_count, 2)
        by_id = {item["id"]: item for item in report["checks"]}
        self.assertEqual(by_id["first"]["status"], "未取得")
        self.assertIn("network unavailable", by_id["first"]["error"])
        self.assertEqual(by_id["second"]["result"], {"changed": True})
        self.assertNotIn("manual", by_id)
        self.assertEqual(by_id["dependabot"]["result"][0]["number"], 3)

    def test_report_is_saved_before_incomplete_review_is_rejected(self):
        import json
        from scripts import release_review as review
        report = {"complete": False, "checks": [{"id": "example", "status": "未取得"}]}
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            with mock.patch.object(review, "collect", return_value=report), \
                    self.assertRaisesRegex(ValueError, "example"):
                review.review(root, "owner/repo")
            self.assertEqual(json.loads((root / "build/release-review.json").read_text(
                encoding="utf-8")), report)


class ReferenceUpdateTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.checker = load_checker()

    def test_registry_is_valid_and_the_repository_holds_no_third_party_text(self):
        registry = self.checker.load_registry(ROOT / "docs" / "reference-sources.json")
        self.assertEqual(self.checker.validate_registry(ROOT, registry), [])
        self.assertFalse((ROOT / "docs" / "reference-snapshots" / "upstream").exists(),
                         "第三方原文只缓存在本机数据目录，不进仓库")
        sources = {source["id"]: source for source in registry["sources"]}
        self.assertEqual(
            set(sources),
             {"open-claude-ui-design-manual", "open-claude-ui-rich-composer",
             "open-claude-ui-scroll-fade", "open-claude-ui-lightbox",
             "folia-wall-blocks", "folia-wall-style", "folia-wall-reflows", "folia-wall-motion", "readme-immich", "readme-bruno", "readme-hoppscotch",
             "vercel-report-design", "vercel-web-interface-guidelines",
             "fiu758-studio-logo-discovery", "rule34-follow-tags-and-collections",
             "f95-masked-gofile-media", "follow-fanbox-gofile-paheal",
             "fanbox-browser-transport", "beeg-profile-layout",
             "vercel-geist-table-ranking",
             "vercel-geist-fieldset-scroller-empty-state",
             "vercel-geist-command-search-loading",
             "vercel-notifications-note",
             "youtube-player-controls-user-screenshot",
             "openaver-related-ranking",
             "vercel-geist-tabs-secondary",
             "vercel-geist-switch-segmented",
             "boardui-input",
             "boardui-modal",
             "boardui-theme",
             "boardui-auth-card",
             "boardui-notification-center",
             "fluid-springs", "fluid-tabs",
             "amane-content-routes",
             "readme-yingku",
             "readme-openaver", "readme-amane",
             "readme-stash", "readme-metatube", "readme-mdcx",
             "readme-neoavdc",
             "readme-javboss", "readme-javdex", "readme-javm", "readme-mdcz",
             "readme-javinizer-go", "readme-ammds-doc", "readme-ammds-docker",
             "readme-javranking-extension", "readme-cuelume",
             "readme-jav-moviemanager", "readme-nassav", "readme-garage",
             "readme-atlas", "readme-javinfo-cli", "readme-javinfo-mcp",
             "readme-javinfo-legacy",
             "evilcharts-registry",
             "youtube-stats-buffer-20260829",
             "loading-dev-clock", "loading-dev-radar", "loading-dev-linear-dots", "loading-dev-gather",
             "loading-dev-blocks", "loading-dev-motion"},
        )
        self.assertNotEqual(
            sources["vercel-report-design"]["url"],
            sources["vercel-web-interface-guidelines"]["url"],
        )

    def test_every_note_file_is_registered_or_says_why_it_is_not(self):
        """取证笔记目录里不许有身份不明的文件。

        React 渲染的规格页、用户截图和「哪个主机还能取到图」这类实测给不出可哈希的上游
        内容，本来就不该登记。但目录里「不该登记」和「忘了登记」长得一模一样，所以未登记的
        必须在正文里自己说明理由。
        """
        registry = self.checker.load_registry(ROOT / "docs" / "reference-sources.json")
        registered = {source["note"] for source in registry["sources"] if "note" in source}
        undeclared = []
        for path in sorted((ROOT / "docs" / "reference-snapshots").glob("*.md")):
            rel = path.relative_to(ROOT).as_posix()
            if rel in registered:
                continue
            if "reference-sources.json" not in path.read_text(encoding="utf-8"):
                undeclared.append(rel)
        self.assertEqual(
            undeclared, [],
            "这些笔记既没登记进 docs/reference-sources.json，也没写明为什么不登记",
        )

    def _source(self, **extra) -> dict:
        return {
            "id": "example",
            "cadence": "monthly",
            "url": "https://example.invalid/reference.md",
            "sha256": self.checker.sha256_bytes(b"same\n"),
            "license": {"id": "MIT"},
            **extra,
        }

    def _git_source(self, **extra) -> dict:
        source = self._source(
            url=f"https://raw.githubusercontent.com/o/r/{'a' * 40}/reference.md",
            git={"repository": "https://github.com/o/r.git", "ref": "refs/heads/main",
                 "revision": "a" * 40},
            license={"id": "MIT", "file": {"path": "LICENSE", "blob": "1" * 40}},
        )
        source.update(extra)
        return source

    def _inspect(self, source, *, live=b"same\n", revision=None, license_file=None, cache=None):
        resolver = mock.Mock(return_value=license_file)
        result = self.checker.inspect_source(
            Path("."), source, fetcher=lambda _url: live,
            revision_resolver=lambda _source: revision, license_resolver=resolver, cache_dir=cache)
        return result, resolver

    def test_a_change_is_diffed_against_the_local_cache_only(self):
        with tempfile.TemporaryDirectory() as temp:
            cache = Path(temp)
            source = self._source()
            without_cache, _ = self._inspect(source, live=b"new\n")
            self.assertTrue(without_cache["changed"])
            self.assertEqual(without_cache["diff"], "")
            self.assertIsNone(without_cache["baseline"])

            (cache / "example").write_bytes(b"same\n")
            with_cache, _ = self._inspect(source, live=b"new\n", cache=cache)
            self.assertIn("-same", with_cache["diff"])
            self.assertIn("+new", with_cache["diff"])
            self.assertEqual((cache / "example").read_bytes(), b"same\n", "检查不改已有的旧文")

            (cache / "example").write_bytes(b"stale\n")
            stale, _ = self._inspect(source, live=b"new\n", cache=cache)
            self.assertEqual(stale["diff"], "", "哈希对不上的缓存不当旧文")

    def test_an_unchanged_source_seeds_the_local_cache(self):
        with tempfile.TemporaryDirectory() as temp:
            cache = Path(temp) / "cache"
            result, _ = self._inspect(self._source(), cache=cache)
            self.assertFalse(result["changed"])
            self.assertEqual((cache / "example").read_bytes(), b"same\n")

    def test_registry_rejects_snapshots_missing_licenses_and_bad_baselines(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            registry = {"sources": [
                self._source(id="snapshot", snapshot="upstream/example.md"),
                {key: value for key, value in self._source(id="unlicensed").items() if key != "license"},
                self._git_source(id="github", license={"id": "MIT"}),
                self._source(id="weekly-without-baseline", cadence="weekly", sha256=None),
                self._source(id="volatile-with-hash", volatile=True, cadence="manual"),
                self._source(id="missing-note", note="docs/reference-snapshots/missing.md"),
                self._git_source(id="readme-only", license={"id": "MIT", "file": None}),
            ]}
            registry["sources"][3].pop("sha256")
            problems = "\n".join(self.checker.validate_registry(root, registry))
            for source_id in ("snapshot", "unlicensed", "github", "weekly-without-baseline",
                              "volatile-with-hash", "missing-note", "readme-only"):
                self.assertIn(source_id, problems)
            registry["sources"][-1]["license"]["note"] = "README 声明，仓库没有许可文件"
            self.assertNotIn("readme-only", "\n".join(self.checker.validate_registry(root, registry)))

    def test_a_moved_revision_with_identical_content_reports_a_compare_link(self):
        result, resolver = self._inspect(self._git_source(), revision="b" * 40,
                                         license_file={"path": "LICENSE", "blob": "1" * 40})
        self.assertFalse(result["changed"])
        self.assertTrue(result["revision_moved"])
        self.assertEqual(result["compare"], f"https://github.com/o/r/compare/{'a' * 40}...{'b' * 40}")
        resolver.assert_called_once_with("o/r", "b" * 40)

    def test_the_license_is_only_rechecked_when_the_revision_moves(self):
        result, resolver = self._inspect(self._git_source(), revision="a" * 40)
        self.assertFalse(result["changed"])
        self.assertIsNone(result["compare"])
        resolver.assert_not_called()

    def test_a_license_change_is_reported_and_must_be_named_on_accept(self):
        import argparse
        import json

        new_license = {"path": "LICENSE", "blob": "2" * 40}
        relicensed, _ = self._inspect(self._git_source(), revision="b" * 40, license_file=new_license)
        self.assertTrue(relicensed["changed"])
        self.assertTrue(relicensed["license_changed"])
        removed, _ = self._inspect(self._git_source(), revision="b" * 40, license_file=None)
        self.assertTrue(removed["license_changed"])

        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            registry = root / "docs" / "reference-sources.json"
            registry.parent.mkdir()
            registry.write_text(json.dumps({"sources": [self._git_source()]}), encoding="utf-8")
            inspect = self.checker.inspect_source

            def inspect_latest(root, source, **kwargs):
                return inspect(root, source, fetcher=lambda _url: b"same\n",
                               revision_resolver=lambda _source: "b" * 40,
                               license_resolver=lambda _repo, _rev: new_license,
                               cache_dir=kwargs.get("cache_dir"))

            args = argparse.Namespace(registry=registry, source="example", license=None,
                                      expected_sha256=self.checker.sha256_bytes(b"same\n"),
                                      expected_revision="b" * 40)
            with mock.patch.object(self.checker, "inspect_source", side_effect=inspect_latest), \
                    mock.patch.object(self.checker, "default_cache_dir", return_value=root / "cache"):
                self.assertEqual(self.checker.command_accept(args), 2)
                args.license = "PolyForm-Noncommercial-1.0.0"
                self.assertEqual(self.checker.command_accept(args), 0)
            accepted = self.checker.load_registry(registry)["sources"][0]
            self.assertEqual(accepted["license"], {"id": "PolyForm-Noncommercial-1.0.0", "file": new_license})
            self.assertEqual(accepted["git"]["revision"], "b" * 40)

    def test_accept_moves_a_pinned_raw_url_and_writes_only_the_local_cache(self):
        import argparse
        import json

        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = self._git_source()
            new = "b" * 40
            expected_url = f"https://raw.githubusercontent.com/o/r/{new}/reference.md"
            fetcher = mock.Mock(return_value=b"updated\n")
            inspect = self.checker.inspect_source
            registry = root / "docs" / "reference-sources.json"
            registry.parent.mkdir()
            registry.write_text(json.dumps({"sources": [source]}), encoding="utf-8")
            cache = root / "cache"

            def inspect_latest(root, source, **kwargs):
                return inspect(root, source, fetcher=fetcher, revision_resolver=lambda _source: new,
                               license_resolver=lambda _repo, _rev: source["license"]["file"],
                               cache_dir=kwargs.get("cache_dir"))

            args = argparse.Namespace(
                registry=registry, source=source["id"], license=None,
                expected_sha256=self.checker.sha256_bytes(b"updated\n"), expected_revision=new,
            )
            with mock.patch.object(self.checker, "inspect_source", side_effect=inspect_latest), \
                    mock.patch.object(self.checker, "default_cache_dir", return_value=cache):
                self.assertEqual(self.checker.command_accept(args), 0)

            accepted = self.checker.load_registry(registry)["sources"][0]
            fetcher.assert_called_once_with(expected_url)
            self.assertEqual(accepted["url"], expected_url)
            self.assertEqual(accepted["git"]["revision"], new)
            self.assertEqual(accepted["sha256"], self.checker.sha256_bytes(b"updated\n"))
            self.assertEqual((cache / "example").read_bytes(), b"updated\n")
            self.assertEqual(sorted(path.name for path in root.rglob("*") if path.is_file()),
                             ["example", "reference-sources.json"])

    def test_a_volatile_page_is_judged_by_its_revision_alone(self):
        source = self._git_source(volatile=True)
        source.pop("sha256")
        fetcher = mock.Mock(side_effect=AssertionError("volatile HTML is not evidence"))
        for revision, changed in (("a" * 40, False), ("b" * 40, True)):
            result = self.checker.inspect_source(
                Path("."), source, fetcher=fetcher,
                revision_resolver=lambda _source, revision=revision: revision,
                license_resolver=lambda _repo, _rev: source["license"]["file"])
            self.assertEqual(result["changed"], changed)
            self.assertIsNone(result["live"])
            self.assertEqual(result["diff"], "")
        fetcher.assert_not_called()

    def test_every_source_has_a_cadence_and_volatile_pages_without_git_are_manual(self):
        source = self._source()
        del source["cadence"]
        volatile = self._source(id="volatile", volatile=True, cadence="weekly")
        volatile.pop("sha256")
        problems = self.checker.validate_registry(Path("."), {"sources": [source, volatile]})
        self.assertTrue(any("example 的 cadence" in problem for problem in problems))
        self.assertTrue(any("volatile 每次取回都不同" in problem for problem in problems))

    def test_an_opted_out_source_is_never_checked_and_cannot_be_registered_again(self):
        opted_out = {"id": "gone", "name": "Gone", "url": "https://github.com/O/R",
                     "opted_out": {"on": "2026-12-03", "issue": "https://example.invalid/issues/1"}}
        registry = {"sources": [opted_out, self._source(id="kept")]}
        self.assertEqual(self.checker.validate_registry(Path("."), registry), [])
        self.assertEqual([s["id"] for s in self.checker.selected_sources(registry, None)], ["kept"])
        self.assertEqual(self.checker.selected_sources(registry, "gone"), [])
        with self.assertRaisesRegex(ValueError, "退出跟踪"):
            self.checker._reject_opted_out(registry, "gone")

        again = self._git_source(id="again")
        again["git"]["repository"] = "https://github.com/o/r.git"
        extra = dict(opted_out, id="extra", url="https://github.com/x/y", sha256="0" * 64)
        problems = "\n".join(self.checker.validate_registry(
            Path("."), {"sources": [opted_out, again, extra]}))
        self.assertIn("again", problems)
        self.assertIn("extra", problems)

    def test_manual_sources_only_run_when_named(self):
        registry = {"sources": [{"id": "weekly", "cadence": "weekly"},
                                {"id": "page", "cadence": "manual"}]}
        default = self.checker.selected_sources(registry, None)
        named = self.checker.selected_sources(registry, "page")
        weekly = self.checker.selected_sources(registry, None, "weekly")
        self.assertEqual([source["id"] for source in default], ["weekly"])
        self.assertEqual([source["id"] for source in named], ["page"])
        self.assertEqual([source["id"] for source in weekly], ["weekly"])

    def test_a_pinned_dependency_reports_when_upstream_moves_past_the_pin(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            pinned = "c" * 40
            (root / "pyproject.toml").write_text(
                f'dependencies = ["dep @ git+https://github.com/o/dep@{pinned}"]\n',
                encoding="utf-8",
            )
            pin = {"id": "dep", "cadence": "weekly", "manifest": "pyproject.toml",
                   "repository": "https://github.com/o/dep.git", "ref": "refs/heads/main"}
            current = self.checker.inspect_pin(root, pin, revision_resolver=lambda _pin: pinned)
            behind = self.checker.inspect_pin(root, pin, revision_resolver=lambda _pin: "d" * 40)
            self.assertFalse(current["changed"])
            self.assertTrue(behind["changed"])
            self.assertEqual(behind["compare"],
                             f"https://github.com/o/dep/compare/{pinned}...{'d' * 40}")

    def test_a_pin_must_name_exactly_one_sha_in_its_manifest(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "pyproject.toml").write_text('dependencies = ["dep==1.0"]\n', encoding="utf-8")
            registry = {"pins": [{"id": "dep", "cadence": "weekly", "manifest": "pyproject.toml",
                                  "repository": "https://github.com/o/dep.git",
                                  "ref": "refs/heads/main"}]}
            problems = self.checker.validate_registry(root, registry)
            self.assertTrue(any("恰好钉住一个 sha" in problem for problem in problems))


if __name__ == "__main__":
    unittest.main()
