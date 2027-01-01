import json
import tempfile
import time
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

from peach.cover_source_sweep import background_provider, collect_sources, review_file, snapshot_candidates
from peach.jav_cover_fetch import DeadlineExceeded


CODE = 'ABC-123'
DMM = 'https://pics.dmm.co.jp/mono/movie/adult/1abc123/1abc123pl.jpg'
JACKET = 'https://pic.duga.jp/unsecure/example/3130/noauth/jacket.jpg'
PRODUCT = 'https://duga.jp/ppv/example-3130/'


def pages(entries):
    def visit(request, timeout, limit):
        status, html = entries[request.url]
        return SimpleNamespace(status=status, body=html.encode('utf-8'), url=request.url)
    return visit


class DugaJacketTests(unittest.TestCase):
    def test_edition_number_and_link_must_belong_to_the_same_product(self):
        search = '<title>ABC-123 （2作品）</title><a href="/ppv/example-10/"></a><a href="/ppv/example-3130/"></a>'
        page = ('<span itemprop="mpn">ABC-123</span>'
                '<a digestmode="jacket" href="https://example.org/a.jpg"></a>'
                '<a digestmode="jacket" href="https://pic.duga.jp/unsecure/example/99/noauth/jacket.jpg"></a>'
                f'<a digestmode="jacket" href="{JACKET}"></a>')
        transport = pages({'https://duga.jp/search/?q=ABC-123&search=1': (200, search),
                           'https://duga.jp/ppv/example-10/': (200, '<span itemprop="mpn">ABC-012</span>'),
                           PRODUCT: (200, page)})
        result = collect_sources(SimpleNamespace(transport=transport), CODE, route=('duga',))
        self.assertEqual([item.url for item in result.candidates], [JACKET])

    def test_loading_page_is_not_a_zero_result(self):
        url = 'https://duga.jp/search/?q=ABC-123&search=1'
        for status, html, expected in [(200, '<title>ABC-123 （0作品）</title>', 'absent'),
                                       (200, '<title>loading</title>', 'unavailable'),
                                       (429, '', 'unavailable'), (503, '', 'unavailable')]:
            result = collect_sources(SimpleNamespace(transport=pages({url: (status, html)})), CODE,
                                     route=('duga',))
            self.assertEqual(result.sources['duga']['status'], expected)
            if status >= 400:
                self.assertEqual(result.sources['duga']['http_status'], status)

    def test_verified_jacket_survives_a_later_product_timeout(self):
        search = '<title>ABC-123 （2作品）</title><a href="/ppv/example-3130/"></a><a href="/ppv/other-9/"></a>'
        page = f'<span itemprop="mpn">ABC-123</span><a digestmode="jacket" href="{JACKET}"></a>'
        visit = pages({'https://duga.jp/search/?q=ABC-123&search=1': (200, search), PRODUCT: (200, page),
                       'https://duga.jp/ppv/other-9/': (503, '')})
        result = collect_sources(SimpleNamespace(transport=visit), CODE, route=('duga',))
        self.assertFalse(result.complete)
        self.assertEqual([item.url for item in result.candidates], [JACKET])


class CoverSourceSweepTests(unittest.TestCase):
    def test_requested_snapshot_root_success_log_and_refresh_reach_comparison(self):
        from peach.jav_cover_fetch import candidate_for
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            folder = root / 'other-metadata' / CODE
            folder.mkdir(parents=True)
            payload = {'id': CODE, 'maker': 'example', 'cover_url': DMM}
            (folder / 'avbase.json').write_text(json.dumps({'result': payload}), encoding='utf-8')
            target = root / f'{CODE}.jpg'
            target.touch()
            with patch('peach.cover_review.sweep', return_value=True) as sweep:
                review_file(Mock(), target, metadata_root=folder.parent,
                            previous=(candidate_for(JACKET), (1000, 674)), refresh=True)
            params = sweep.call_args.kwargs
            self.assertEqual(params['snapshots'], [('avbase', payload)])
            self.assertTrue(params['refresh'])
            self.assertEqual(params['previous_url'], JACKET)
            self.assertEqual([item.url for item in params['prior_candidates']], [JACKET])

    def test_explicit_maker_route_only_queries_its_named_member(self):
        provider = Mock()
        provider.amane.return_value = [('prestige', {'id': CODE, 'cover_urls': [
            'https://www.prestige-av.com/api/media/example.jpg']})]
        result = collect_sources(provider, CODE, route=('prestige',))
        self.assertEqual(set(result.sources), {'prestige'})
        provider.site.assert_not_called()

    def test_automatic_lookup_uses_noninteractive_transport(self):
        with patch('peach.cover_source_sweep.LibraryMetadataProvider') as factory:
            provider = background_provider('secrets', public_cache='cache')
            factory.assert_called_once_with('secrets', public_cache='cache')
            self.assertFalse(provider.transport.inner.allow_browser)
            self.assertFalse(provider.transport.inner.javdb_account_fallback)

    def test_maker_image_requires_product_identity_and_an_official_host(self):
        for payload in ({'id': CODE, 'cover_url': 'https://unrelated.example/a.jpg'},
                        {'cover_url': 'https://cdn.up-timely.com/a.jpg'}):
            self.assertEqual(snapshot_candidates(CODE, 'makers', payload), ())

    def test_maker_number_in_mgs_jacket_excludes_a_compilation(self):
        good = 'https://image.mgstage.com/images/prestigepremium/300mium/999/pb_e_300mium-999.jpg'
        compilation = 'https://image.mgstage.com/images/prestige/sp/tre/111/pake-03_sp-tre-111.jpg'
        record = {'id': '300MIUM-999', 'cover_urls': [compilation, good]}
        for source in ('mgstage', 'avbase'):
            self.assertEqual([c.url for c in snapshot_candidates('300MIUM-999', source, record)], [good])

    def test_previous_sources_survive_deadline_and_next_attempt_prioritizes_unasked_site(self):
        prior = {'avbase': {'status': 'found', 'urls': [DMM]}}
        provider = Mock()
        provider.site.side_effect = DeadlineExceeded('errors.javCoverFetch.deadline')
        checkpoints = []
        route = ('avbase', 'javbus', 'javdb')
        result = collect_sources(provider, CODE, route=route, previous=prior,
                                 checkpoint=checkpoints.append, deadline=time.monotonic() + 20)
        self.assertFalse(result.complete)
        self.assertEqual(checkpoints[-1]['javbus']['status'], 'unavailable')
        self.assertEqual(provider.site.call_args.args[:2], ('javbus', CODE))
        provider.site.reset_mock()
        provider.site.side_effect = None
        provider.site.return_value = {'id': CODE, 'cover_url': 'https://c0.jdbstatic.com/covers/ef/efg.jpg'}
        resumed = collect_sources(provider, CODE, route=route, previous=result.sources)
        self.assertEqual([call.args[0] for call in provider.site.call_args_list], ['javdb', 'javbus'])
        self.assertEqual([c.url for c in resumed.candidates], [DMM])
        self.assertEqual(resumed.sources['javdb']['evidence_urls'], ['https://c0.jdbstatic.com/covers/ef/efg.jpg'])

    def test_official_links_from_cached_index_participate_without_requery(self):
        provider = Mock()
        snap = {'id': CODE, 'cover_urls': [DMM, 'https://c0.jdbstatic.com/covers/example.jpg']}
        result = collect_sources(provider, CODE, snapshots=[('avbase', snap)], route=('avbase',),
                                 previous={'duga': {'status': 'absent', 'urls': []}})
        provider.site.assert_not_called()
        self.assertTrue(result.complete)
        self.assertIn(DMM, {c.url for c in result.candidates})
        self.assertFalse(any('jdbstatic' in c.url for c in result.candidates))
