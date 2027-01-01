"""「修复与迁移」的封面一项：估算哪些封面要补修、服务起来后自动按三步做完、做过的不再算待处理。"""
from __future__ import annotations

import io
import json
import os
import sqlite3
import tempfile
import unittest
from contextlib import contextmanager
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from PIL import Image

from peach import cover_artwork, cover_repair, jav_poster_crop, repair_center
from peach.jav_poster_crop import FOLD, MANUAL


def jpeg(size) -> bytes:
    buffer = io.BytesIO()
    Image.new("RGB", size, (120, 90, 80)).save(buffer, "JPEG")
    return buffer.getvalue()


class Database:
    def __init__(self, path: Path):
        self.path = path
        with self.write_transaction() as connection:
            connection.execute("CREATE TABLE ledger_upgrade_repair(id TEXT PRIMARY KEY, applied_at TEXT, result_json TEXT)")

    @contextmanager
    def write_transaction(self):
        connection = sqlite3.connect(self.path)
        try:
            with connection:
                yield connection
        finally:
            connection.close()

    def rows(self):
        with self.write_transaction() as connection:
            return connection.execute("SELECT id, result_json FROM ledger_upgrade_repair").fetchall()


class CoverRepairTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp())
        self.covers = self.root / "covers"
        self.covers.mkdir()
        self.state = self.root / "state"
        self.database = Database(self.root / "ledger.db")
        self.repair = cover_repair.CoverRepair(self.covers, self.state, self.database, self.root / "secrets")

    def cover(self, code: str, size=(800, 538), record: dict | None = None, rules: bool = True) -> Path:
        path = self.covers / f"{code}.jpg"
        path.write_bytes(jpeg(size))
        box = {"x0": 421, "y0": 0, "x1": size[0], "y1": size[1], "method": FOLD}
        sidecar = {"version": jav_poster_crop.ALGORITHM_VERSION, "px": list(size), "box": box, **(record or {})}
        if rules:
            sidecar["rules"] = jav_poster_crop.CROP_RULES
        jav_poster_crop.write_sidecar(path, sidecar)
        from peach.cover_artwork import FACE_ALGORITHM_VERSION
        path.with_suffix(".face.json").write_text(json.dumps({"version": FACE_ALGORITHM_VERSION, "px": list(size),
                                                              "face": None}), encoding="utf-8")
        return path

    def test_the_plan_lists_old_crops_doubtful_covers_and_missing_faces(self):
        current = self.cover("SSIS-001")
        old_rules = self.cover("SSIS-002", rules=False)
        manual = self.cover("SSIS-003", record={"box": {"x0": 400, "y0": 0, "x1": 800, "y1": 538, "method": MANUAL},
                                                "source": jav_poster_crop.MANUAL_SOURCE}, rules=False)
        promo = self.cover("STARS-080", size=(800, 564))
        no_face = self.cover("SSIS-004")
        no_face.with_suffix(".face.json").unlink()
        plan = self.repair.plan()
        self.assertEqual([path.stem for path, _ in plan["crop"]], [old_rules.stem])
        self.assertEqual([path.stem for path, _ in plan["judge"]], [promo.stem], "比例不标准、没有来源记录的按番号补判")
        self.assertEqual([path.stem for path in plan["face"]], [no_face.stem])
        self.assertNotIn(current.stem, {path.stem for path, _ in plan["crop"]})
        self.assertNotIn(manual.stem, {path.stem for path, _ in plan["crop"]}, "手工框只有用户自己能换")

    def test_missing_crop_or_nonstandard_ratio_alone_never_queues_a_layout_lookup(self):
        normal = self.cover('SSIS-201')
        odd = self.cover('NEW-202', size=(920, 538))
        sod_normal = self.cover('START-203')
        logo = self.cover('NEW-204')
        promo = self.cover('STARS-205', size=(800, 564))
        for target in (normal, odd, sod_normal, logo, promo):
            target.with_suffix('.poster.json').unlink()
        image = Image.new('RGB', (800, 538), 'white')
        image.paste('red', (40, 150, 95, 190))
        image.paste('navy', (440, 0, 676, 538))
        image.save(logo)
        plan = self.repair.plan()
        self.assertEqual([p for p, _ in plan['judge']], [promo])
        self.assertCountEqual([p for p, _ in plan['crop']], [normal, odd, sod_normal, logo, promo])
        self.assertIsNotNone(cover_repair.eligible(normal, every=True, named=False))
        self.assertIsNotNone(cover_repair.eligible(odd, every=False, named=True))
        # 已有成功日志能排除非 DMM 来源，即使宣传图有换图线索。
        (self.covers.parent / 'cover-fetch-log.csv').write_text(
            'code,result,url\nSTARS-205,found,https://image.mgstage.com/test/pb_e_stars-205.jpg\n')
        self.assertIsNone(cover_repair.eligible(promo, every=False, named=False))

    def test_known_dmm_framing_hints_use_the_local_crop_pass(self):
        target = self.cover('NEW-209', record={'box': {'method': jav_poster_crop.RATIO}})
        target.with_suffix('.scraping.json').write_text(json.dumps({
            'source_url': 'https://pics.dmm.co.jp/digital/video/new00209/new00209pl.jpg', 'title': '【VR】作品'}))
        target.with_suffix('.face.json').write_text(json.dumps({'px': [800, 538], 'layout': 'still'}))
        plan = self.repair.plan()
        self.assertEqual(plan['judge'], [])
        self.assertEqual(plan['review'], [])
        self.assertEqual(plan['crop'], [(target, (800, 538))])
        cover_repair.recrop(self.covers, plan['crop'])
        saved = jav_poster_crop.read_sidecar(target)
        self.assertEqual(saved['box']['method'], jav_poster_crop.NONE)
        self.assertEqual(saved['title'], '【VR】作品')
        self.assertEqual(self.repair.plan()['crop'], [])
        self.assertEqual(self.repair.plan()['judge'], [])

    def test_unlogged_promo_canvas_requires_measured_pixels_without_a_spine(self):
        target = self.cover('NEW-210', size=(800, 600))
        target.with_suffix('.poster.json').unlink()
        self.assertIsNone(cover_repair.eligible(target, every=False, named=False))
        gradient = Image.linear_gradient('L').rotate(90).resize((800, 600)).convert('RGB')
        gradient.save(target)
        self.assertEqual(cover_repair.layout_review_reasons(target, {}, {}, gradient.size), ('promo-without-spine',))
        self.assertIsNotNone(cover_repair.eligible(target, every=False, named=False))

    def test_cover_face_spine_and_crossing_text_read_the_same_image_under_unicode_path(self):
        reference = self.cover("SSIS-001")
        directory = self.covers / "中文封面"
        directory.mkdir()
        cover = directory / reference.name
        cover.write_bytes(reference.read_bytes())
        detector = SimpleNamespace(detect=lambda image: [])
        reader = SimpleNamespace(code_box=lambda image, code, anchor: (420, 424),
                                 text_across=lambda image, cut: 3)
        with patch("peach.spine_label.default_reader", return_value=reader):
            for path in (reference, cover):
                with self.subTest(path=path):
                    self.assertEqual(cover_repair.face_of(path, detector)["px"], [800, 538])
                    self.assertEqual(cover_repair.crop_inputs(path, 800, 538)["spine"], (420, 424))
                    self.assertEqual(cover_artwork.text_across_file(path)(420), 3)

    @unittest.skipUnless(os.name == "nt", "Windows path decoding")
    def test_unicode_paths_repair_old_automatic_crops_once_and_keep_manual_crops(self):
        reference = self.cover("SSIS-001", record={"rules": 3}, rules=False)
        if str(reference.absolute()).isascii():
            self.assertFalse(cover_repair.crop_stale(reference, (800, 538)))
        self.covers = self.covers / "中文封面"
        self.covers.mkdir()
        old = self.cover("SSIS-002", record={"rules": 3}, rules=False)
        manual_record = jav_poster_crop.manual_record(800, 538, {"x0": 420, "y0": 0, "x1": 800, "y1": 538})
        manual = self.cover("SSIS-003", record={**manual_record, "rules": 3}, rules=False)
        repair = cover_repair.CoverRepair(self.covers, self.state, self.database, self.root / "secrets")
        with patch("peach.spine_label.default_reader", return_value=None):
            self.assertEqual(repair.plan()["crop"], [(old, (800, 538))])
            cover_repair.recrop(self.covers, repair.plan()["crop"])
        self.assertEqual(repair.plan()["crop"], [])
        self.assertEqual(jav_poster_crop.read_sidecar(old)["rules"], jav_poster_crop.CROP_RULES)
        self.assertEqual(jav_poster_crop.read_sidecar(manual)["rules"], 3)

    def test_a_cover_checked_without_a_dmm_portrait_is_not_pending_again(self):
        """素人系本来就没有 DMM 竖版图：查过一次记下，下次估算不再算待处理；图换了才再查。"""
        promo = self.cover("STARS-241", size=(800, 564))
        promo.with_suffix('.scraping.json').write_text(json.dumps({
            'source_url': 'https://pics.dmm.co.jp/digital/video/1stars00241/1stars00241pl.jpg',
            'title': '【VR】作品'}))
        with patch.object(cover_repair, "judge", return_value={"code": promo.stem, "status": "no_portrait"}), \
                patch("peach.spine_label.default_reader"), patch("peach.body_parts.default_detector", return_value=None), \
                patch("peach.face_detect.FaceDetector"), patch.object(cover_repair, "HostLimitedTransport"), \
                patch.object(cover_repair, "SourceTransport"):
            self.repair.status()
            self.repair.worker.join()
            self.repair.begin()
            self.repair.worker.join()
        self.assertEqual(self.repair.plan()["judge"], [])
        promo.write_bytes(jpeg((820, 578)))
        self.assertEqual([path.stem for path, _ in self.repair.plan()["judge"]], [promo.stem])

    def test_a_portrait_too_small_to_compare_is_not_pending_again(self):
        """SBP-274 型：取到了竖版图，但老片只有 147×200，比不出结论，边车里没有判定，照样记下不再算待处理。"""
        promo = self.cover("STARS-242", size=(800, 564), record={"box": {"x0": 0, "y0": 0, "x1": 800, "y1": 564,
                                                                         "method": jav_poster_crop.NONE}})
        promo.with_suffix('.scraping.json').write_text(json.dumps({
            'source_url': 'https://pics.dmm.co.jp/digital/video/1stars00242/1stars00242pl.jpg'}))
        promo.with_suffix('.face.json').write_text(json.dumps({'px': [800, 564], 'layout': 'still'}))
        judged = {"code": promo.stem, "status": "judged", "verdict": None, "package": False}
        with patch.object(cover_repair, "judge", return_value=judged), \
                patch("peach.spine_label.default_reader"), patch("peach.body_parts.default_detector", return_value=None), \
                patch("peach.face_detect.FaceDetector"), patch.object(cover_repair, "HostLimitedTransport"), \
                patch.object(cover_repair, "SourceTransport"):
            self.repair.status()
            self.repair.worker.join()
            self.repair.begin()
            self.repair.worker.join()
        self.assertEqual(self.repair.plan()["judge"], [])

    def test_a_run_recrops_old_sidecars_records_a_receipt_and_backs_up_what_changed(self):
        old = self.cover("SSIS-002", rules=False)
        with patch("peach.spine_label.default_reader"), patch("peach.body_parts.default_detector", return_value=None), \
                patch("peach.face_detect.FaceDetector"), patch.object(cover_repair, "HostLimitedTransport"), \
                patch.object(cover_repair, "SourceTransport"), \
                patch("peach.cover_artwork.spine_box", return_value=None), \
                patch("peach.cover_artwork.text_across_file", return_value=lambda cut: 0):
            self.assertEqual(self.repair.status()["phase"], "estimating")
            self.repair.worker.join()
            self.assertEqual(self.repair.status(), {"phase": "ready", "covers": 1})
            self.repair.begin()
            self.repair.worker.join()
        self.assertEqual(jav_poster_crop.read_sidecar(old)["rules"], jav_poster_crop.CROP_RULES)
        (row_id, result), = self.database.rows()
        self.assertTrue(row_id.startswith(cover_repair.RECEIPT_PREFIX))
        self.assertIn("recropped", json.loads(result))
        self.assertEqual(self.repair.plan()["crop"], [])

    def test_a_run_uses_local_models_only_and_skips_faces_when_the_face_model_is_missing(self):
        """后台补修不联网取模型；没有人脸模型时照样重算切点、记回执，缺脸的几张留到下次。"""
        from peach.face_detect import FaceModelUnavailable
        old = self.cover("SSIS-002", rules=False)
        old.with_suffix(".face.json").unlink()
        with patch("peach.spine_label.default_reader") as reader, \
                patch("peach.body_parts.default_detector", return_value=None) as parts, \
                patch("peach.face_detect.FaceDetector",
                      side_effect=FaceModelUnavailable("errors.faceDetect.faceModelMissing", {"path": "yunet.onnx"})) as detector, \
                patch.object(cover_repair, "HostLimitedTransport"), patch.object(cover_repair, "SourceTransport"), \
                patch("peach.cover_artwork.spine_box", return_value=None), \
                patch("peach.cover_artwork.text_across_file", return_value=lambda cut: 0):
            self.repair.status()
            self.repair.worker.join()
            self.repair.begin()
            self.repair.worker.join()
        for call in (reader, parts, detector):
            self.assertEqual(call.call_args.kwargs, {"allow_download": False})
        self.assertEqual(jav_poster_crop.read_sidecar(old)["rules"], jav_poster_crop.CROP_RULES)
        (row_id, result), = self.database.rows()
        self.assertTrue(row_id.startswith(cover_repair.RECEIPT_PREFIX))
        self.assertNotIn("faces", json.loads(result))
        self.assertEqual(self.repair.plan()["face"], [old])

    def test_nothing_starts_before_the_estimate(self):
        self.assertFalse(self.repair.begin())

    def test_upgrade_reviews_old_network_covers_and_preserves_unowned_and_manual_artwork(self):
        from datetime import timedelta
        from peach import cover_review
        from peach.cover_source_sweep import SweepResult
        from peach.jav_cover_fetch import Candidate

        old = self.cover("TEST-001")
        self.cover("TEST-002")
        manual = self.cover("TEST-003")
        old_image = old.read_bytes()
        old.with_suffix(".scraping.json").write_text(json.dumps({
            "source_url": "https://image.mgstage.com/test/popsample-old.jpg", "resolver": "peach-jav-cover-v1"}))
        manual.with_suffix(".scraping.json").write_text(json.dumps({
            "source": cover_artwork.USER_COVER_SOURCE, "resolver": "peach-jav-cover-v1"}))
        self.assertEqual(self.repair.plan()["review"], [old])
        url = "https://image.mgstage.com/test/pb_e_test-001.jpg"
        result = SweepResult((Candidate("mgstage", url),), {}, True)
        fresh = jpeg((1200, 810))
        with patch("peach.cover_source_sweep.background_provider") as provider, patch(
                "peach.cover_source_sweep.collect_sources",
                side_effect=[SweepResult(result.candidates, {}, False), result]) as collect, patch.object(
                cover_review, "download", return_value=(fresh, Image.open(io.BytesIO(fresh)))) as download, patch(
                "peach.feed_followup.RETRY_AFTER", timedelta(milliseconds=10)):
            provider.return_value.budget_spent.return_value = False
            self.repair.start(delay=0)
            self.repair._service.join(15)
            self.assertFalse(self.repair._service.is_alive())
        self.assertEqual(collect.call_count, 2)
        download.assert_called_once()
        self.assertEqual(old.read_bytes(), fresh)
        backups = list(self.state.glob("cover-artwork-*/TEST-001.jpg"))
        self.assertEqual([path.read_bytes() for path in backups], [old_image])
        self.assertTrue(cover_review.review_result(old))
        self.assertEqual(self.repair.plan()["review"], [])

    def test_upgrade_and_feed_skip_clean_covers_even_with_an_affected_prefix(self):
        from peach.feed_followup import cover_search_finished
        def installed(code, url, **extras):
            target = self.cover(code)
            target.with_suffix('.scraping.json').write_text(json.dumps({
                'resolver': 'peach-jav-cover-v1', 'source_url': url, **extras}))
            return target

        clean = installed('STARS-201', 'https://pics.dmm.co.jp/mono/movie/1stars201/1stars201pl.jpg')
        promo = installed('STARS-202', 'https://pics.dmm.co.jp/digital/video/1stars00202/1stars00202pl.jpg')
        other = installed('EXAMPLE-221', 'https://pics.dmm.co.jp/digital/video/example00221/example00221pl.jpg')
        preview = installed('EXAMPLE-222', 'https://image.mgstage.com/test/popsample-222.jpg')
        first = installed('EXAMPLE-223', 'https://image.mgstage.com/test/pb_e_example-223.jpg', resolver='first-picture')
        logo = installed('EXAMPLE-224', 'https://image.mgstage.com/test/pb_e_example-224.jpg')
        panel = Image.new('RGB', (800, 538), 'white')
        panel.paste('black', (50, 200, 120, 240))
        panel.paste('navy', (450, 0, 640, 538))
        panel.save(logo)
        manual = installed('EXAMPLE-225', 'https://image.mgstage.com/test/popsample-225.jpg',
                           source=cover_artwork.USER_COVER_SOURCE)
        panel.save(preview)  # 同样的标志版，预览图来源另有换图依据。
        self.assertCountEqual(self.repair.plan()['review'], [promo, preview, first])
        for path in (clean, other, manual, logo):
            self.assertTrue(cover_search_finished(self.covers, path.stem))
        for path in (promo, preview, first):
            self.assertFalse(cover_search_finished(self.covers, path.stem))

    def test_only_identity_matched_explicit_snapshot_triggers_direct_image_check(self):
        from collections import Counter
        from peach import cover_review
        root = self.root / 'sources' / 'library-metadata'
        root.mkdir(parents=True)
        def stock(code, snapshot_code):
            target = self.cover(code)
            origin = f'https://image.mgstage.com/test/pb_e_{code.lower()}.jpg'
            target.with_suffix('.scraping.json').write_text(json.dumps({'resolver': 'old', 'source_url': origin}))
            url = f'https://pics.dmm.co.jp/mono/movie/{code.lower().replace("-", "")}/jacketpl.jpg'
            (root / f'{code}-avbase.json').write_text(json.dumps({'id': snapshot_code, 'cover_urls': [url]}))
            return target, url

        wanted, url = stock('NEW-251', 'NEW-251')
        stock('NEW-252', 'OTHER-888')
        self.assertEqual(self.repair.plan()['review'], [wanted])
        with patch('peach.cover_source_sweep.background_provider') as make, patch(
                'peach.cover_source_sweep._discover', side_effect=AssertionError('unexpected catalog lookup')), patch.object(
                cover_review, 'download', return_value=None) as download:
            make.return_value.budget_spent.return_value = False
            self.repair._review_stock([wanted], self.root / 'backup', Counter(), lambda: None)
        self.assertIn(url, [call.args[1].url for call in download.call_args_list])
        self.assertTrue(cover_review.review_result(wanted))
        self.assertEqual(self.repair.plan()['review'], [])

    def test_the_service_starts_on_its_own_after_the_delay(self):
        """升级后不等人点：服务起来、估算出有待处理的就开工；只读副本不动封面。"""
        old = self.cover("SSIS-002", rules=False)
        with patch("peach.spine_label.default_reader"), patch("peach.body_parts.default_detector", return_value=None),                 patch("peach.face_detect.FaceDetector"), patch.object(cover_repair, "HostLimitedTransport"),                 patch.object(cover_repair, "SourceTransport"),                 patch.object(cover_repair, "judge", return_value={"code": "SSIS-002", "status": "no_portrait"}),                 patch("peach.cover_artwork.spine_box", return_value=None),                 patch("peach.cover_artwork.text_across_file", return_value=lambda cut: 0):
            self.repair.start(delay=0)
            self.repair._service.join()
            self.repair.worker.join()
        self.assertEqual(jav_poster_crop.read_sidecar(old)["rules"], jav_poster_crop.CROP_RULES)
        replica = cover_repair.CoverRepair(self.covers, self.state, self.database, self.root, available=lambda: False)
        self.cover("SSIS-003", rules=False)
        replica.start(delay=0)
        replica._service.join()
        self.assertEqual(replica.status()["phase"] if replica.worker else "idle", "idle")

    def test_a_stopped_service_does_not_start(self):
        self.cover("SSIS-002", rules=False)
        self.repair.stop()
        self.repair.start(delay=0.2)
        self.repair.stop()
        self.repair._service.join()
        self.assertIsNone(self.repair.worker)


class RepairCenterTests(unittest.TestCase):
    def test_the_item_queues_with_a_cover_count_and_then_reports_the_last_run(self):
        self.assertEqual(repair_center._cover_artwork({"phase": "ready", "covers": 12}, []),
                         {"state": "pending", "covers": 12})
        self.assertEqual(repair_center._cover_artwork({"phase": "estimating"}, []),
                         {"state": "pending", "estimating": True})
        self.assertIn(("cover-artwork", "auto", "catalog"), repair_center.ITEMS)
        rows = [(f"{cover_repair.RECEIPT_PREFIX}1", 1.0, {"judged": 3, "recropped": 40, "faces": 7, "failed": 1})]
        self.assertEqual(repair_center._cover_artwork({"phase": "ready", "covers": 0}, rows),
                         {"state": "done", "changed": 50})
        self.assertEqual(repair_center._cover_artwork(None, []), {"state": "none"})


if __name__ == "__main__":
    unittest.main()
