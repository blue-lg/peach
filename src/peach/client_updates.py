"""浏览器和脚本的本机版本快照，以及 Sleazy 公开发行版本查询。"""
from __future__ import annotations

import hashlib
import json
import re
from functools import lru_cache
from pathlib import Path

import httpx

from . import __version__, release_updates
from .buildinfo import frozen_build
from .config import PROJECT_ROOT
from .peach_proxy import http_client

SLEAZY_METADATA = 'https://api.sleazyfork.org/en/scripts/600821.json'


def public_userscript_version(root: Path) -> str | None:
    """通过实例代理查询 Sleazy 的公开发行版本。"""
    try:
        with http_client(root=root, timeout=4) as client:
            response = client.get(SLEAZY_METADATA)
            response.raise_for_status()
            data = response.json()
    except (httpx.HTTPError, ValueError):
        return None
    if isinstance(data, dict) and data.get('id') == 600821:
        version = data.get('version')
        if isinstance(version, str) and re.fullmatch(r'\d{1,5}\.\d{1,5}\.\d{1,5}', version, re.ASCII):
            return version
    return None


def runtime_identity() -> dict:
    paths = list(sorted(Path(__file__).parent.glob('*.py')))
    paths += sorted((PROJECT_ROOT / 'web/dist').glob('*'))
    signature = tuple((str(path), path.stat().st_mtime_ns, path.stat().st_size)
                      for path in paths if path.is_file())
    return _identity(signature)


@lru_cache(maxsize=1)
def _identity(signature) -> dict:
    digest = hashlib.sha256(__version__.encode())
    build = frozen_build()
    if build is not None:
        digest.update(str(build).encode())
    for name, _, _ in signature:
        path = Path(name)
        digest.update(path.name.encode())
        digest.update(path.read_bytes())
    return {'version': __version__, 'build_id': digest.hexdigest()[:24]}


def userscript_release() -> dict:
    data = json.loads((PROJECT_ROOT / 'web/integrations/jav-userscript-release.json').read_text(encoding='utf-8'))
    return {'version': data['version'], 'minimum_version': data.get('bridge_min_version', data['version']),
            'install_url': data['install_url'],
            'release_url': 'https://sleazyfork.org/zh-CN/scripts/600821'}


def snapshot(automatic=None) -> dict:
    saved = automatic.snapshot().get('result') if automatic is not None else None
    return {'runtime': runtime_identity(), 'release': saved or release_updates.snapshot(),
            'userscript': userscript_release()}
