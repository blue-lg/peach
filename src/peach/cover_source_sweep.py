"""按番号核对各个适用图源，保留每站答复供后台任务续查。"""
from __future__ import annotations

import json
import re
import time
from dataclasses import dataclass
from urllib.parse import urlencode, urljoin, urlsplit

import httpx
from bs4 import BeautifulSoup

from . import metadata_amane, metadata_routes
from .source_page_words import DUGA_RESULT_COUNT
from .catalog_rules import same_release_code
from .http import public_https_url
from .jav_cover_fetch import (IMAGE_URL, PREVIEW_IMAGE, Candidate, DeadlineExceeded, NotFound, Unavailable,
                              _fetch, candidate_for, code_variants, is_cross_product_cover, is_javdb_image,
                              mgstage_images, official_image_candidates, prestige_images, proxyable_cover_url)
from .library_processing import LibraryMetadataProvider, _official_evidence, is_missing
from .javdb_public import PublicSourceUnavailable
from .metadata import MetadataProviderError, identifies_code, relayed
from .scraping_access import SOURCES, SourceBudgetExhausted, SourcePaused
from .scripting import host_under
from .sources import SITE_SOURCES, Session, SourceFailure

_FINISHED = ('found', 'absent')
_DUGA = 'https://duga.jp/'
_PRODUCT = re.compile(r'/ppv/([a-z0-9][a-z0-9-]*)-(\d+)/')
_COVER_SITES = frozenset((*metadata_routes.OFFICIAL_STAGE, *metadata_routes.COMMUNITY_STAGE,
                          *metadata_routes.AMANE_STAGE)) - {'fc2ppvdb'}


@dataclass(frozen=True)
class SweepResult:
    candidates: tuple[Candidate, ...]
    sources: dict
    complete: bool


def background_provider(secrets_root, *, public_cache=None, **options):
    """后继任务可复用匿名快照与来源冷却，遇到验证页留待下次。"""
    provider = LibraryMetadataProvider(secrets_root, public_cache=public_cache, **options)
    raw = provider.transport.inner
    raw.allow_browser = False
    raw.javdb_account_fallback = False
    return provider


def cached_snapshots(root, code):
    """读取本次指定目录下各来源的成功快照，保留厂牌、内容编号和所有图址。"""
    if root is None:
        return []
    entries = []
    for variant in code_variants(code):
        for file in sorted((root / variant).glob('*.json')):
            try:
                wrapper = json.loads(file.read_text(encoding='utf-8-sig'))
            except (ValueError, OSError):
                continue
            payload = wrapper.get('result') if isinstance(wrapper, dict) else None
            if not isinstance(payload, dict):
                continue
            source = str(payload.get('source') or wrapper.get('source') or file.stem).lower()
            if source not in _COVER_SITES:
                continue
            if not identifies_code(code, payload):
                if payload.get('id') or not any(_index_image_matches(code, url) for url in _urls(payload)):
                    continue
                payload = dict(payload, id=code)
            entries.append((source, payload))
    return entries


def review_file(provider, target, *, metadata_root=None, previous=None, fc2=None, route=None, deadline=None,
                refresh=False):
    """手动和批量入口共用的单片比较，保留其自定义成功日志及快照目录。"""
    from . import cover_review
    from .jav_cover_fetch import HOSTS_UNREACHABLE_CODE, NO_CANDIDATES_CODE, CoverConnectError
    entries = cached_snapshots(metadata_root, target.stem)
    hints = [payload[key] for _, payload in entries for key in ('maker', 'studio', 'label')
             if isinstance(payload.get(key), str)]
    exact = previous[0] if previous else None
    prior = [item for item in (fc2, exact) if item and _image_url(target.stem, item.url)
             and any(_trusted_host(site, item.url) for site in (*_COVER_SITES, 'duga'))]
    changed = cover_review.sweep(provider, target, snapshots=entries, hints=hints, route=route,
                                 prior_candidates=prior, previous_url=exact.url if exact else '',
                                 deadline=deadline, refresh=refresh)
    record = cover_review.review_status(target)
    if not target.is_file():
        if record.get('complete'):
            raise NotFound(NO_CANDIDATES_CODE)
        errors = record.get('image_errors') or {}
        if errors and all('Connect' in str(err) for err in errors.values()):
            raise CoverConnectError(HOSTS_UNREACHABLE_CODE)
        raise Unavailable('errors.javCoverFetch.catalogUnfinished')
    return changed, record


def _duga_page(transport, url, deadline):
    body = _fetch(transport, url, referer=_DUGA, limit=2 * 1024 * 1024, deadline=deadline)
    return BeautifulSoup(body, 'html.parser', from_encoding='utf-8')


def _duga_source(transport, code, deadline):
    """DUGA 站内号不同于片商番号。只取商品页厂家番号吻合的原始封套。"""
    try:
        search = _duga_page(transport, _DUGA + 'search/?' + urlencode({'q': code, 'search': '1'}), deadline)
    except NotFound as exc:
        raise Unavailable(*relayed('DUGA search page unavailable')) from exc
    count = re.search(DUGA_RESULT_COUNT, search.title.get_text() if search.title else '')
    if not count:
        raise Unavailable(*relayed('DUGA search result unavailable'))
    total = int(count[1].replace(',', ''))
    if total == 0:
        return {'status': 'absent', 'urls': []}
    products = {}
    for link in search.select('a[href]'):
        url = urljoin(_DUGA, link['href'])
        parts = urlsplit(url)
        product = _PRODUCT.fullmatch(parts.path)
        if parts.scheme == 'https' and parts.netloc == 'duga.jp' and product:
            products[parts.path] = product.groups()
    if not products:
        raise Unavailable(*relayed('DUGA product links unavailable'))
    addresses = []
    incomplete = len(products) < total
    for path, (label, serial) in products.items():
        try:
            page = _duga_page(transport, urljoin(_DUGA, path), deadline)
        except NotFound:
            incomplete = True
            continue
        except (Unavailable, DeadlineExceeded, SourcePaused, SourceBudgetExhausted, httpx.TransportError):
            if not addresses:
                raise
            incomplete = True
            break
        mpn = page.select_one('[itemprop="mpn"]')
        if mpn is None:
            incomplete = True
            continue
        if not same_release_code(code, mpn.get('content') or mpn.get_text(strip=True)):
            continue
        before = len(addresses)
        for anchor in page.select('a[digestmode="jacket"][href]'):
            url = urljoin(_DUGA, anchor['href'])
            parts = urlsplit(url)
            if (parts.scheme == 'https' and parts.netloc == 'pic.duga.jp'
                    and parts.path == f'/unsecure/{label}/{serial}/noauth/jacket.jpg'):
                addresses.append(url)
        if before == len(addresses):
            incomplete = True
    return {'status': 'unavailable' if incomplete else ('found' if addresses else 'absent'),
            'urls': list(dict.fromkeys(addresses))}


def _urls(payload):
    values = payload.get('cover_urls') or []
    if not isinstance(values, (tuple, list)):
        values = []
    return dict.fromkeys(url for url in [*values, payload.get('cover_url')]
                         if isinstance(url, str) and url)


def _image_url(code, url):
    return (isinstance(url, str) and public_https_url(url) and IMAGE_URL.fullmatch(url)
            and not is_cross_product_cover(code, url) and not is_javdb_image(url))


def _candidate(source, url):
    if source in metadata_routes.FC2_STAGE:
        return Candidate(urlsplit(url).hostname, url, SITE_SOURCES['fc2'].DEFAULT.referer)
    if source == '1pondo':
        return Candidate(urlsplit(url).hostname, url, SITE_SOURCES[source].DEFAULT.referer)
    return candidate_for(url)


def _trusted_host(source, url):
    if not public_https_url(url):
        return False
    parts = urlsplit(url)
    if parts.netloc != parts.hostname:
        return False
    if proxyable_cover_url(url):
        return True
    if source == 'duga':
        return parts.hostname == 'pic.duga.jp' and bool(re.fullmatch(
            r'/unsecure/[a-z0-9-]+/\d+/noauth/jacket\.jpg', parts.path))
    if source in metadata_routes.FC2_STAGE:
        return (host_under(parts.hostname, ('contents.fc2.com',)) or
                bool(re.fullmatch(r'contents-thumbnail\d*\.fc2\.com', parts.hostname)))
    if source == 'makers':
        # 联合片商官网的作品封面统一由这家 CDN 分发。
        return parts.hostname == 'cdn.up-timely.com'
    return source in (*metadata_routes.AMANE_OFFICIAL_STAGE, '1pondo') and host_under(
        parts.hostname, SOURCES.get(source, {}).get('domains', ()))


def _index_image_matches(code, url):
    parts = urlsplit(url)
    if parts.hostname == 'image.mgstage.com':
        filename = parts.path.rsplit('/', 1)[-1]
        match = re.fullmatch(r'(?:pb_e_|pake-03_(?:sp-)?)([a-z0-9-]+)\.jpe?g', filename, re.I)
        return bool(match and identifies_code(code, {'id': match[1]}))
    return identifies_code(code, {'source_url': url})


def snapshot_candidates(code, source, payload):
    """发行方记录给出的原图、以及索引明确指向本作的官方图片。"""
    if not isinstance(payload, dict) or not identifies_code(code, payload):
        return ()
    candidates = []
    if source in metadata_routes.OFFICIAL_STAGE:
        evidence = _official_evidence([(source, dict(payload, cover_urls=list(_urls(payload))))])
        candidates.extend(evidence.candidates if evidence else ())
    if source == '1pondo':
        candidates.extend(_candidate(source, url) for url in _urls(payload)
                          if urlsplit(url).hostname in ('www.1pondo.tv', 'smovie.1pondo.tv'))
    if source in (*metadata_routes.COMMUNITY_STAGE, *metadata_routes.AMANE_STAGE):
        for url in _urls(payload):
            if proxyable_cover_url(url) and _index_image_matches(code, url):
                candidates.extend(official_image_candidates(url))
    # MGS 的单品文件名自带番号。资料页列的合集在同一家图片主机，也须排除。
    def belongs(candidate):
        url = candidate.url
        if not _image_url(code, url) or not _trusted_host(source, url):
            return False
        if urlsplit(url).hostname == 'image.mgstage.com':
            return _index_image_matches(code, url)
        return True
    return tuple({item.url: item for item in candidates if belongs(item)}.values())


def stock_snapshot_candidates(code, snapshots, old_url, checked):
    """仅取同一作品快照明确给出的官方原图，不将推导的 CDN 镜像当成升级线索。"""
    if not old_url:
        return ()
    seen = {old_url, *checked, *(item.url for item in official_image_candidates(old_url))}
    candidates = {}
    for source, payload in snapshots:
        if not isinstance(payload, dict):
            continue
        explicit = _urls(payload)
        for item in snapshot_candidates(code, source, payload):
            if item.url in explicit and item.url not in seen and item.kind != PREVIEW_IMAGE:
                candidates[item.url] = item
    return tuple(candidates.values())


def _direct_jackets(provider, source, code, deadline):
    """片商桥未取得时用原有直连入口。区分返回 404 与返回验证页或网络失败。"""
    statuses = []
    verified_products = set()
    searched = False

    def observe(request, timeout, limit):
        nonlocal searched
        path = urlsplit(request.url).path
        if source == 'prestige' and path.startswith('/api/product/') and path.split('/')[-1] not in verified_products:
            raise NotFound(*relayed('Prestige release number differs'))
        response = provider.transport(request, timeout, limit)
        statuses.append(response.status)
        if source == 'prestige' and path == '/api/search' and response.status == 200:
            try:
                hits = json.loads(response.body)['hits']['hits']
                for hit in hits:
                    product = hit['_source']
                    if identifies_code(code, {'id': product.get('deliveryItemId')}):
                        verified_products.add(str(product.get('productUuid') or ''))
                searched = True
            except (ValueError, KeyError, TypeError):
                pass
        return response

    lookup = mgstage_images if source == 'mgstage' else prestige_images
    pictures = lookup(observe, code, deadline=deadline)
    urls = [item.url for item in pictures if _image_url(code, item.url) and _trusted_host(source, item.url)
            and (source != 'mgstage' or _index_image_matches(code, item.url))]
    if urls and (source != 'prestige' or verified_products):
        return {'status': 'found', 'urls': urls}
    if (searched and not verified_products) or (statuses and all(status == 404 for status in statuses)):
        return {'status': 'absent', 'urls': []}
    raise Unavailable(*relayed('Official jacket lookup incomplete'))


def _discover(provider, source, code, deadline):
    if source == 'duga':
        return _duga_source(provider.transport, code, deadline)
    if source in (*metadata_routes.AMANE_OFFICIAL_STAGE, *metadata_routes.AMANE_STAGE):
        try:
            # 后台高清补图不为一次封面查询启动下载并安装整套片商桥。
            if isinstance(provider, LibraryMetadataProvider):
                from .config import TOOLS_DIR
                metadata_amane.AmaneBridge.create(provider.tools_root or TOOLS_DIR)
            entries = provider.amane(code, deadline=deadline, route=(source,))
        except (Unavailable, MetadataProviderError, SourceFailure):
            if source not in ('prestige', 'mgstage'):
                raise
            return _direct_jackets(provider, source, code, deadline)
        record = _record(code, source, [payload for _, payload in entries])
        if record['status'] == 'absent' and source in ('prestige', 'mgstage'):
            return _direct_jackets(provider, source, code, deadline)
        return record
    elif source == 'javarchive':
        entries = [(source, record.payload()) for record in SITE_SOURCES[source]().records(
            code, session=Session(provider.transport, deadline))]
    else:
        entries = [(source, provider.site(source, code, deadline=deadline))]
    return _record(code, source, [payload for _, payload in entries])


def _record(code, source, payloads):
    urls = {}
    evidence_urls = {}
    for payload in payloads:
        if not identifies_code(code, payload):
            continue
        urls.update((one.url, None) for one in snapshot_candidates(code, source, payload))
        if source in (*metadata_routes.COMMUNITY_STAGE, *metadata_routes.AMANE_STAGE, 'javarchive'):
            for url in _urls(payload):
                if not public_https_url(url) or is_cross_product_cover(code, url):
                    continue
                host = urlsplit(url).hostname
                if (_trusted_host(source, url) or is_javdb_image(url)
                        or host_under(host, SOURCES.get(source, {}).get('domains', ()))):
                    evidence_urls[url] = None
    record = {'status': 'found' if urls or evidence_urls else 'absent', 'urls': list(urls)}
    if evidence_urls:
        record['evidence_urls'] = list(evidence_urls)
    return record


def _cover_sites(code, route, hints):
    chain = route if route is not None else metadata_routes.route_for_code(code, *hints)
    lineup = list(dict.fromkeys(site for site in chain if site in _COVER_SITES or site == 'duga'))
    if route is None and 'prestige' in lineup and 'mgstage' not in lineup:
        lineup.append('mgstage')
    if (route is None and 'duga' not in lineup and any(site in metadata_routes.OFFICIAL_STAGE for site in lineup)
            and metadata_routes.classify(code, *hints) in ('censored', 'amateur')):
        lineup.append('duga')
    return lineup


def _source_failure(exc):
    record = {'status': 'absent' if is_missing(exc) else 'unavailable',
              'urls': [], 'reason': getattr(exc, 'code', type(exc).__name__)}
    status = getattr(exc, 'status_code', None)
    detail = (getattr(exc, 'params', None) or {}).get('detail')
    if isinstance(detail, str) and re.fullmatch(r'HTTP \d{3}', detail):
        status = int(detail[-3:])
    if isinstance(status, int):
        record['http_status'] = status
    if isinstance(exc, SourceFailure):
        record['kind'] = exc.reason.value
    return record


def collect_sources(provider, code, *, snapshots=(), previous=None, checkpoint=None, deadline=None,
                    route=None, hints=()) -> SweepResult:
    """尚未作答的图源先查。阶段预算耗尽时返回已取得的候选，未完成站下次续查。"""
    lineup = _cover_sites(code, route, hints)
    prior = previous if isinstance(previous, dict) else {}
    sources = {name: prior[name] for name in lineup if isinstance(prior.get(name), dict)}
    cached = {}
    for name, payload in snapshots:
        if name in lineup and isinstance(payload, dict):
            cached.setdefault(name, []).append(payload)
    # 上一轮超时的站排在从没问过的站后面，避免一直卡在同一个站。
    pending = sorted((site for site in lineup if sources.get(site, {}).get('status') not in _FINISHED),
                     key=lambda site: (site in sources, sources.get(site, {}).get('checked_at', 0)))
    for site in pending:
        if deadline is not None and time.monotonic() >= deadline:
            break
        exhausted = False
        try:
            saved = _record(code, site, cached.get(site, ()))
            record = saved if saved['status'] == 'found' else _discover(provider, site, code, deadline)
        except (DeadlineExceeded, SourceBudgetExhausted, SourcePaused, NotFound, Unavailable,
                SourceFailure, PublicSourceUnavailable, MetadataProviderError, httpx.TransportError) as exc:
            exhausted = isinstance(exc, (DeadlineExceeded, SourceBudgetExhausted))
            record = _source_failure(exc)
        previous_urls = sources.get(site, {}).get('urls', ())
        if previous_urls and record['status'] == 'unavailable':
            record['urls'] = list(dict.fromkeys([*previous_urls, *record['urls']]))
        record['checked_at'] = time.time()
        sources[site] = record
        if checkpoint is not None:
            checkpoint(dict(sources))
        if exhausted:
            break
    candidates = {url: _candidate(site, url) for site, record in sources.items()
                  for url in record.get('urls', ()) if _image_url(code, url) and _trusted_host(site, url)}
    return SweepResult(tuple(candidates.values()), sources,
                       all(sources.get(site, {}).get('status') in _FINISHED for site in lineup))
