"""先保存可用的商品图，后台按适用来源补查同一作品的封面。"""
from __future__ import annotations

from contextlib import contextmanager
import hashlib
import io
import json
import time
from functools import lru_cache
from pathlib import Path

import httpx
from filelock import FileLock, Timeout
from PIL import Image, ImageChops, ImageStat, UnidentifiedImageError

from . import jav_cover_fetch as fetch
from .catalog_rules import code_letter_stem
from .fsutil import atomic_write_text
from .scraping_access import SourceBudgetExhausted, SourcePaused

VERSION = 1


def _record_path(target):
    return target.parent.parent / 'cover-search' / (target.stem + '.json')


def _load(path):
    try:
        doc = json.loads(path.read_text(encoding='utf-8'))
        return doc if isinstance(doc, dict) else {}
    except (OSError, ValueError):
        return {}


def _stamp(target):
    try:
        info = target.stat()
        return [info.st_size, info.st_mtime_ns]
    except FileNotFoundError:
        return None


def review_status(target):
    """当前图像版本的每站结果以及下载进度。"""
    doc = _load(_record_path(target))
    if doc.get('version') == VERSION and doc.get('image') == _stamp(target):
        return doc
    return {}


def review_result(target):
    return review_status(target).get('complete')


@lru_cache(maxsize=4)
def _logged_origins(path, mtime):
    return {row.get('code'): row['url'] for row in fetch.logged_rows(path)
            if row.get('url') and fetch.fetch_result(row.get('result')) == fetch.FOUND}


def prior_url(target, evidence, previous_url=''):
    if evidence.get('source_url'):
        return str(evidence['source_url'])
    if previous_url:
        return previous_url
    log = target.parent.parent / 'cover-fetch-log.csv'
    if log.is_file():
        return _logged_origins(log, log.stat().st_mtime_ns).get(target.stem, '')
    return ''


def managed(target, evidence):
    """自动安装的新图与有来源日志的旧图都可补查。"""
    return bool(evidence.get('resolver') or evidence.get('installed_sha256')
                or evidence.get('raw_sha256') or prior_url(target, {}))


@contextmanager
def _locked(target):
    path = _record_path(target)
    path.parent.mkdir(parents=True, exist_ok=True)
    lock = FileLock(str(path) + '.lock', timeout=0)
    try:
        lock.acquire()
    except Timeout:
        yield None
        return
    try:
        doc = _load(path)
        if doc.get('version') != VERSION or doc.get('image') != _stamp(target):
            hints = doc.get('hints', {}) if doc.get('version') == VERSION else {}
            doc = {'version': VERSION, 'sources': {}, 'checked': [], 'complete': False, 'hints': hints}
        def save():
            doc['image'] = _stamp(target)
            atomic_write_text(path, json.dumps(doc, ensure_ascii=False))
        yield doc, save
    finally:
        lock.release()


def begin_review(target):
    """给首次取图登记待查状态，首轮无图时也能由下一趟补查。"""
    with _locked(target) as state:
        if state:
            _, save = state
            save()


def remember_sources(target, snapshots):
    """登记从这部作品的资料页取得的全部官方图址，供补图任务复用。"""
    from .cover_source_sweep import _record
    with _locked(target) as state:
        if not state:
            return
        doc, save = state
        hints = dict(doc.get('hints', {}))
        for site, payload in snapshots:
            record = _record(target.stem, site, [payload])
            urls = [*record.get('urls', []), *record.get('evidence_urls', [])]
            if urls:
                combined = list(dict.fromkeys([*hints.get(site, []), *urls]))
                if combined != hints.get(site):
                    hints[site] = combined
                    doc['sources'].pop(site, None)
        if hints != doc.get('hints', {}):
            doc.update(hints=hints, complete=False)
            save()


def _read_image(data):
    with Image.open(io.BytesIO(data)) as image:
        if getattr(image, 'is_animated', False) or min(image.size) < 1:
            raise ValueError('invalid cover')
        image.load()
        return image.convert('RGB')


def download(transport, candidate, code, deadline):
    if not fetch._usable_candidates(code, [candidate], {}, 0, 0) or fetch.is_javdb_image(candidate.url):
        return None
    try:
        data = fetch._fetch(transport, candidate.url, referer=candidate.referer,
                            limit=16 * 1024 * 1024, deadline=deadline)
        image = _read_image(data)
    except (fetch.NotFound, UnidentifiedImageError, OSError, ValueError, Image.DecompressionBombError):
        return None
    if image.width < fetch.SMALL_MIN_WIDTH:
        return None
    if fetch.is_package_image(candidate.url) and image.width > image.height and not fetch.legible_dvd(image):
        return None
    return data, image


def first_picture(transport, code, url, deadline):
    """取资料已经给出的、可核对商品号的官方图片，只下载一次。"""
    if not fetch.proxyable_cover_url(url) or fetch.is_cross_product_cover(code, url):
        return None
    candidate = fetch.candidate_for(url)
    try:
        got = download(transport, candidate, code, deadline)
    except (fetch.DeadlineExceeded, SourceBudgetExhausted):
        raise
    except (fetch.Unavailable, SourcePaused, httpx.TransportError):
        return None
    if got:
        data, image = got
        return candidate, image.size, data
    return None


def publish_first(provider, code, cover_root, entries, deadline):
    """一站刚答复就安装可验证的正品图，后面各站继续补资料。"""
    from .cover_artwork import install_cover
    from .cover_source_sweep import snapshot_candidates
    target = Path(cover_root) / (code + '.jpg')
    remember_sources(target, entries)
    if target.is_file():
        return
    for site, payload in entries:
        for candidate in snapshot_candidates(code, site, payload):
            if candidate.kind == fetch.PREVIEW_IMAGE:
                continue
            try:
                got = download(provider.transport, candidate, code, deadline)
            except (fetch.DeadlineExceeded, SourceBudgetExhausted):
                raise
            except (fetch.Unavailable, SourcePaused, httpx.TransportError):
                break
            if not got:
                continue
            data, image = got
            digest = hashlib.sha256(data).hexdigest()
            install_cover(target, code, data, image.size, expected_image=[], evidence={
                'code': code, 'source': candidate.source, 'source_url': candidate.url,
                'title': payload.get('title') or '', 'width': image.width, 'height': image.height,
                'raw_sha256': digest, 'installed_sha256': digest, 'checked_at': time.time(),
                'resolver': 'first-picture'})
            return


def _panels(image):
    """白底标志封套与同版完整封套共用右侧正封。"""
    if not 1.35 <= image.width / image.height <= 1.9:
        return None
    thumb = image.resize((120, 80), Image.Resampling.BOX)
    left = thumb.crop((1, 1, 54, 79))
    red, green, blue = left.split()
    darkest = ImageChops.darker(ImageChops.darker(red, green), blue)
    white = sum(darkest.histogram()[231:]) / (left.width * left.height)
    right = thumb.crop((66, 1, 119, 79))
    return white, right


def pending_snapshot_comparison(status):
    """空的来源路由表示只比较已知图址，续查仍须保持这个范围。"""
    return status.get('route_basis') == [[], []] and status.get('complete') is False


def stock_search_needed(target, evidence, size, status):
    """已知为自动采集的旧图，须有当前图片或旧取图方式的证据才安排搜站。"""
    if status.get('complete'):
        return False
    if pending_snapshot_comparison(status):
        return False  # 仅续查本地快照里的候选，不扩大到搜索目录。
    if evidence.get('resolver') == 'first-picture' or (
            evidence.get('resolver') == 'source-review' and status.get('complete') is False):
        return True
    url = prior_url(target, evidence)
    if max(size) < fetch.MIN_WIDTH or fetch.is_cross_product_cover(target.stem, url):
        return True
    if fetch.candidate_for(url).kind == fetch.PREVIEW_IMAGE:
        return True
    # SOD 的配信横图曾按像素面积胜过同番号的 DVD 封套。两项证据须同时满足。
    return bool(code_letter_stem(target.stem) in fetch.SOD_STREAMING_PREFIXES and fetch.dmm_portrait_url(url)
                and fetch.is_streaming_image(url))


def preferred(image, old, candidate, old_url):
    dvd = fetch.is_package_image(candidate.url) and image.width > image.height
    if dvd and not fetch.legible_dvd(image):
        return False
    if old is None:
        return True
    old_candidate = fetch.candidate_for(old_url)
    if candidate.kind == fetch.PREVIEW_IMAGE and old_candidate.kind != fetch.PREVIEW_IMAGE:
        return False
    a, b = _panels(image), _panels(old)
    if a and b and max(a[0], b[0]) > .72 and min(a[0], b[0]) < .48:
        diff = ImageStat.Stat(ImageChops.difference(a[1], b[1])).mean
        if max(diff) < 22:
            return a[0] < b[0]
    if (image.width < image.height) != (old.width < old.height):
        # 横版和独立竖版分开保存，避免把已有横封换成竖图。
        return image.width >= image.height
    if candidate.kind != fetch.PREVIEW_IMAGE and old_candidate.kind == fetch.PREVIEW_IMAGE:
        return True
    if fetch.is_package_image(old_url) and old.width > old.height:
        if not fetch.legible_dvd(old):
            return True
        if not dvd:
            return False
    elif dvd:
        return True
    return image.width * image.height > old.width * old.height


def _best_front(target, old, image):
    """两版正封一致时保留分辨率更高的那一版；独立竖图保留完整画面。"""
    from . import jav_poster_crop as crop
    if old is None or crop.is_manual(crop.read_sidecar(target)):
        return None
    if image.width < image.height and old.width >= old.height:
        if image.height < old.height:
            return None
        front = image
    elif old.width < old.height and image.width >= image.height:
        if old.height < image.height:
            return None
        front = old
    else:
        a, b = _panels(image), _panels(old)
        if not a or not b or max(a[0], b[0]) <= .72 or min(a[0], b[0]) >= .48:
            return None
        if max(ImageStat.Stat(ImageChops.difference(a[1], b[1])).mean) >= 22:
            return None
        source = image if image.height > old.height else old
        width = round(source.height * crop.PANEL_ASPECT)
        front = source.crop((source.width - width, 0, source.width, source.height))
    path = crop.front_path(target)
    if path.is_file():
        with Image.open(path) as kept:
            if kept.height >= front.height:
                return path.read_bytes()
    buf = io.BytesIO()
    front.save(buf, format='JPEG', quality=95)
    return buf.getvalue()


def sweep(provider, target, *, snapshots=(), deadline=None, hints=(), route=None,
          prior_candidates=(), previous_url='', refresh=False, backup=None):
    """逐源留回执，成功的候选在下一轮不再下载；未作答留到下次重试。"""
    from .cover_artwork import is_user_cover
    from .cover_source_sweep import collect_sources
    from . import jav_poster_crop as crop
    target = Path(target)
    if is_user_cover(target) or crop.is_manual(crop.read_sidecar(target)):
        return False
    snapshots = tuple(snapshots)
    if snapshots:
        remember_sources(target, snapshots)
    with _locked(target) as state:
        if not state:
            return False
        doc, save = state
        if refresh:
            doc.update(sources={}, checked=[], complete=False, image_errors={})
            doc.pop('community', None)
            doc.pop('best_size', None)
            save()
        extra = {c.url for c in prior_candidates} - set(doc['checked'])
        basis = [list(route) if route is not None else None, list(hints)]
        if doc.get('complete') and target.is_file() and not extra and doc.get('route_basis') == basis:
            return False
        doc.update(route_basis=basis, complete=False, reviewed_at=time.time())
        def checkpoint(sources):
            doc['sources'] = sources
            save()
        known = list(snapshots)
        for name, urls in doc.get('hints', {}).items():
            known.append((name, {'id': target.stem, 'cover_urls': urls}))
        # 发现来源与取图共用动作预算，慢目录未答时也要给已发现的图片留出下载时间。
        discovery_deadline = None
        if deadline is not None:
            now = time.monotonic()
            discovery_deadline = now + max(0, deadline - now) * .6
        result = collect_sources(provider, target.stem, snapshots=known, previous=doc['sources'],
                                 checkpoint=checkpoint, deadline=discovery_deadline, route=route, hints=hints)
        changed, images_done = _compare_images(provider, target, result, doc, save, deadline,
                                               prior_candidates, previous_url, backup)
        compared = True
        if images_done:
            compared, improved = _community_picture(provider, target, result, doc, deadline, backup)
            changed |= improved
        old_url = prior_url(target, _load(target.with_suffix('.scraping.json')), previous_url)
        doc['complete'] = (not fetch.is_cross_product_cover(target.stem, old_url)
                           and result.complete and images_done and compared)
        save()
        return changed


def _compare_images(provider, target, result, doc, save, deadline, prior_candidates, previous_url, backup):
    checked = set(doc['checked'])
    changed = False
    evidence = _load(target.with_suffix('.scraping.json'))
    from .images import measure_image_file
    old_url = prior_url(target, evidence, previous_url) if measure_image_file(target) else ''
    candidates = {c.url: c for c in (*prior_candidates, *result.candidates)}
    # 首图先装横图；DMM 配套竖图有时比封套右半边清楚，留在后台比较。
    for url in (*candidates, old_url):
        portrait = fetch.dmm_portrait_url(url)
        if portrait and fetch.proxyable_cover_url(portrait) and not fetch.is_cross_product_cover(target.stem, portrait):
            candidates.setdefault(portrait, fetch.candidate_for(portrait))
    errors = doc.setdefault('image_errors', {})
    for candidate in sorted(candidates.values(), key=lambda c: c.url in errors):
        if target.is_file() and candidate.url == old_url:
            checked.add(candidate.url)
        if candidate.url in checked:
            continue
        try:
            got = download(provider.transport, candidate, target.stem, deadline)
        except (fetch.DeadlineExceeded, SourceBudgetExhausted):
            break
        except (fetch.Unavailable, SourcePaused, httpx.TransportError) as exc:
            errors[candidate.url] = getattr(exc, 'code', type(exc).__name__)
            continue
        errors.pop(candidate.url, None)
        if got:
            data, image = got
            best = doc.get('best_size', [0, 0])
            if image.width * image.height > best[0] * best[1]:
                doc['best_size'] = list(image.size)
            changed |= install_better(target, candidate, data, image, previous_url=old_url, backup=backup)
            old_url = prior_url(target, _load(target.with_suffix('.scraping.json')), previous_url)
        checked.add(candidate.url)
        doc['checked'] = sorted(checked)
        save()
    doc['checked'] = sorted(checked)
    images_done = all(url in checked for url in candidates)
    return changed, images_done


def install_better(target, candidate, data, image, *, verified_by=(), previous_url='', backup=None):
    """在同一安装锁里核对原件版本，保存胜出的横图和正封。"""
    from .cover_artwork import install_cover, is_user_cover
    from . import jav_poster_crop as crop
    if is_user_cover(target) or crop.is_manual(crop.read_sidecar(target)):
        return False
    expected = _stamp(target) or []
    prior = _load(target.with_suffix('.scraping.json'))
    old_url = prior_url(target, prior, previous_url)
    old_data = target.read_bytes() if expected else None
    try:
        old = _read_image(old_data) if old_data else None
    except (OSError, ValueError, Image.DecompressionBombError):
        old = None
    wrong = bool(old_url and fetch.is_cross_product_cover(target.stem, old_url))
    if verified_by and not wrong:
        from .library_processing import _corrects_kept_cover
        wrong = _corrects_kept_cover(target, candidate, data, verified_by)
    better = wrong or preferred(image, old, candidate, old_url)
    front = None if wrong else _best_front(target, old, image)
    front_path = crop.front_path(target)
    kept_front = front_path.read_bytes() if front_path.exists() and not wrong else None
    if not better and (not front or front == kept_front):
        return False
    if better:
        digest = hashlib.sha256(data).hexdigest()
        prior.update(source=candidate.source, source_url=candidate.url, width=image.width, height=image.height,
                     raw_sha256=digest, installed_sha256=digest, verified_by=list(verified_by),
                     checked_at=time.time(), resolver='source-review')
        if fetch.is_javdb_image(candidate.url):
            prior['watermarked'] = True
        else:
            prior.pop('watermarked', None)
    install_cover(target, target.stem, data if better else old_data, image.size if better else old.size,
                  evidence=prior, separate_front=front or kept_front, expected_image=expected, backup=backup)
    return True


def _community_picture(provider, target, result, doc, deadline, backup):
    from .community_catalog import origin_of, verified_cover
    groups = [(site, {'cover_urls': [url for url in record.get('evidence_urls', ())
                                    if origin_of(url) in ('javdb', 'javbus')]})
              for site, record in result.sources.items()]
    groups = [(site, group) for site, group in groups if group['cover_urls']]
    if not groups:
        return True, False
    signature = hashlib.sha256(json.dumps([groups, _stamp(target)], sort_keys=True).encode()).hexdigest()
    if doc.get('community') == signature:
        return True, False
    reference = None
    if target.is_file():
        url = prior_url(target, _load(target.with_suffix('.scraping.json')))
        if url and not fetch.is_cross_product_cover(target.stem, url):
            data = target.read_bytes()
            try:
                reference = fetch.candidate_for(url), _read_image(data).size, data
            except (OSError, ValueError, Image.DecompressionBombError):
                pass
    try:
        candidate, _, data, origins = verified_cover(
            provider.transport, target.stem, groups, reference=reference, deadline=deadline,
            allow_watermarked=getattr(provider, 'watermarked_covers', False))
    except fetch.NotFound:
        doc['community'] = signature
        return True, False
    except (fetch.Unavailable, fetch.DeadlineExceeded, SourcePaused, SourceBudgetExhausted, httpx.TransportError):
        return False, False
    improved = False
    if origins or not target.is_file():
        improved = install_better(target, candidate, data, _read_image(data), verified_by=origins, backup=backup)
    doc['community'] = hashlib.sha256(json.dumps([groups, _stamp(target)], sort_keys=True).encode()).hexdigest()
    return True, improved
