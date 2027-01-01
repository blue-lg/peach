"""首次可用图与跨来源后台比较。"""
import io
import json
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from PIL import Image, ImageDraw

from peach import cover_review, feed_followup, jav_poster_crop as crop
from peach.cover_source_sweep import SweepResult
from peach.jav_cover_fetch import Candidate, Unavailable, is_cross_product_cover


def jacket(width, logo=False):
    height = round(width / 1.48)
    image = Image.new('RGB', (width, height), 'white' if logo else 'navy')
    draw = ImageDraw.Draw(image)
    if logo:
        draw.rectangle((width*.05,height*.45,width*.39,height*.54), fill='red')
    else:
        for y in range(0,height,30):
            draw.line((0,y,width*.45,y),fill='orange',width=10)
    draw.rectangle((width*.52,0,width,height),fill='teal')
    draw.ellipse((width*.60,height*.1,width*.9,height*.8),fill='orange')
    out = io.BytesIO()
    image.save(out, 'JPEG')
    return out.getvalue(), image


class CoverReviewTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.target = Path(temp.name) / 'covers/TEST-001.jpg'
        self.target.parent.mkdir()
        self.logo = Candidate('mgstage', 'https://image.mgstage.com/test/pb_e_test-001.jpg')
        self.full = Candidate('duga', 'https://pic.duga.jp/unsecure/example/0001/noauth/jacket.jpg')
        self.provider = SimpleNamespace(transport=object())

    def test_complete_jacket_and_higher_resolution_front_survive_in_either_order(self):
        for first_logo in (True,False):
            with self.subTest(first_logo=first_logo):
                target = self.target.with_name('TEST-001' + str(first_logo) + '.jpg')
                items = [(self.logo, *jacket(1125, True)), (self.full, *jacket(800))]
                if not first_logo:
                    items.reverse()
                for candidate, data, image in items:
                    cover_review.install_better(target, candidate, data, image)
                with Image.open(target) as image:
                    self.assertEqual(image.size,(800,541))
                with Image.open(crop.front_path(target)) as front:
                    self.assertEqual(front.height,760)
                self.assertEqual(json.loads(target.with_suffix('.scraping.json').read_text())['source_url'], self.full.url)

    def test_source_interruption_retries_only_unfinished_pictures(self):
        known = SweepResult((self.logo, self.full), {}, True)
        temporary = Unavailable('errors.javCoverFetch.catalogUnfinished')
        with patch('peach.cover_source_sweep.collect_sources', return_value=known), patch.object(
                cover_review,'download',side_effect=[jacket(1125,True),temporary,jacket(800)]) as download:
            self.assertTrue(cover_review.sweep(self.provider,self.target))
            self.assertFalse(cover_review.review_result(self.target))
            self.assertTrue(cover_review.sweep(self.provider,self.target))
            self.assertTrue(cover_review.review_result(self.target))
            self.assertFalse(cover_review.sweep(self.provider,self.target))
        self.assertEqual([call.args[1] for call in download.call_args_list],[self.logo,self.full,self.full])

    def test_first_picture_is_installed_before_the_next_metadata_source_answers(self):
        code = self.target.stem
        url = 'https://pics.dmm.co.jp/mono/movie/adult/test001/test001pl.jpg'
        provider = self.provider
        def community(code, *, deadline, route, received):
            first = [('avbase',{'id':code,'title':'first','cover_urls':[url]})]
            received(first)
            self.assertTrue(self.target.is_file())
            return first
        provider.community = community
        with patch.object(cover_review,'download',return_value=jacket(800)) as requests:
            fields, given = feed_followup.collect(provider,code,cover_root=self.target.parent)
        self.assertEqual(fields['title'],'first')
        self.assertEqual(given,url)
        self.assertEqual(requests.call_count,1)

    def test_unrelated_mgs_compilation_is_not_a_fallback_image(self):
        self.assertTrue(is_cross_product_cover('300MIUM-123','https://image.mgstage.com/images/prestige/sp/tre/999/pake-03_sp-tre-999.jpg'))
        self.assertFalse(is_cross_product_cover('300MIUM-123','https://image.mgstage.com/images/prestigepremium/300mium/123/pb_e_300mium-123.jpg'))

    def test_library_miss_leaves_a_followup_for_additional_sources(self):
        from peach.library_processing import LibraryMetadataProvider
        options = (self.provider, self.target.stem, self.target.parent, None, (), (), None)
        self.assertIsNone(LibraryMetadataProvider._review_cover(*options))
        self.assertIs(cover_review.review_result(self.target), False)
        result = SweepResult((self.full,), {}, True)
        with patch('peach.cover_source_sweep.collect_sources', return_value=result), patch.object(
                cover_review, 'download', return_value=jacket(800)):
            self.assertTrue(LibraryMetadataProvider._review_cover(*options))
        self.assertTrue(self.target.is_file())
        self.assertTrue(cover_review.review_result(self.target))

    def test_usable_dvd_wins_in_either_order_and_blurred_dvd_falls_back(self):
        from PIL import ImageFilter
        dvd = Candidate('dmm', 'https://pics.dmm.co.jp/mono/movie/test001/test001pl.jpg')
        stream = Candidate('dmm', 'https://pics.dmm.co.jp/digital/video/test00001/test00001pl.jpg')
        large = Image.new('RGB', (2184, 1639))
        small = Image.effect_noise((800, 538), 80).convert('RGB')
        blurred = small.filter(ImageFilter.GaussianBlur(10))
        self.assertTrue(cover_review.preferred(small, large, dvd, stream.url))
        self.assertFalse(cover_review.preferred(large, small, stream, dvd.url))
        self.assertFalse(cover_review.preferred(blurred, large, dvd, stream.url))
        self.assertTrue(cover_review.preferred(large, blurred, stream, dvd.url))

    def test_dmm_companion_can_supply_a_sharper_front_after_first_picture(self):
        url = 'https://pics.dmm.co.jp/digital/video/test00001/test00001pl.jpg'
        candidate = Candidate('dmm', url)
        cover_review.install_better(self.target, candidate, *jacket(800))
        image = Image.new('RGB', (800, 1200), 'purple')
        buf = io.BytesIO()
        image.save(buf, 'JPEG')
        with patch('peach.cover_source_sweep.collect_sources', return_value=SweepResult((candidate,), {}, True)), patch.object(
                cover_review, 'download', return_value=(buf.getvalue(), image)) as download:
            self.assertTrue(cover_review.sweep(self.provider, self.target))
        self.assertTrue(download.call_args.args[1].url.endswith('ps.jpg'))
        with Image.open(self.target) as whole, Image.open(crop.front_path(self.target)) as front:
            self.assertEqual(whole.size, (800, 541))
            self.assertEqual(front.size, (800, 1200))
