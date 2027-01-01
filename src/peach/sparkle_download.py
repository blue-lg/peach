"""Cache signed macOS archives without starting Sparkle's installer."""
from __future__ import annotations

import base64
import hashlib
import mmap
import secrets
import shutil
from contextlib import contextmanager
from dataclasses import dataclass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

import httpx
from filelock import FileLock
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

from .fsutil import atomic_path
from .peach_proxy import http_client
from .release_updates import DOWNLOADS_BASE, RELEASES_URL, download_sources


@dataclass(frozen=True)
class Archive:
    url: str
    size: int
    signature: bytes

    @classmethod
    def from_item(cls, item):
        url = str(item.fileURL().absoluteString())
        signature = item.propertiesDictionary()["enclosure"]["sparkle:edSignature"]
        size = int(item.contentLength())
        if urlsplit(url).scheme != "https" or size <= 0:
            raise ValueError("Invalid Sparkle enclosure")
        return cls(url, size, base64.b64decode(signature, validate=True))

    def path(self, cache: Path) -> Path:
        suffix = Path(urlsplit(self.url).path).suffix
        if suffix not in {".delta", ".dmg"}:
            raise ValueError("Unsupported Sparkle archive")
        return cache / (hashlib.sha256(self.signature).hexdigest() + suffix)

    def verify(self, path: Path, key: Ed25519PublicKey) -> None:
        if path.stat().st_size != self.size:
            raise ValueError("Incomplete Sparkle download")
        with path.open("rb") as stream, mmap.mmap(stream.fileno(), 0, access=mmap.ACCESS_READ) as data:
            key.verify(self.signature, data)

    def fetch(self, cache: Path, public_key: str) -> Path:
        path = self.path(cache)
        cache.mkdir(mode=0o700, parents=True, exist_ok=True)
        with FileLock(cache / "download.lock"):
            # A quit during prefetch can leave atomic_path's temporary file.
            for partial in cache.glob(".*.tmp.*"):
                partial.unlink(missing_ok=True)
            return self._fetch_locked(path, public_key)

    def _fetch_locked(self, path: Path, public_key: str) -> Path:
        key = Ed25519PublicKey.from_public_bytes(base64.b64decode(public_key, validate=True))
        if path.exists():
            try:
                self.verify(path, key)
                return path
            except (ValueError, InvalidSignature):
                path.unlink(missing_ok=True)
        with http_client(follow_redirects=True, timeout=30) as client:
            sources = download_sources(self.url)
            if path.suffix == ".delta" and self.url.startswith(RELEASES_URL + "/download/"):
                sources = (self.url, DOWNLOADS_BASE + "/sparkle/deltas/" + self.url.rsplit("/", 1)[1])
            for source in sources:
                try:
                    with atomic_path(path) as partial:
                        with client.stream("GET", source) as response, partial.open("wb") as stream:
                            response.raise_for_status()
                            for chunk in response.iter_bytes(256 * 1024):
                                if stream.tell() + len(chunk) > self.size:
                                    raise ValueError("Oversized Sparkle download")
                                stream.write(chunk)
                        self.verify(partial, key)
                    break
                except (httpx.HTTPError, ValueError, InvalidSignature) as exc:
                    last_error = exc
            else:
                raise last_error
        for old in path.parent.glob("*"):
            if old != path and len(old.stem) == 64 and old.suffix in {".dmg", ".delta"}:
                old.unlink(missing_ok=True)
        return path


@contextmanager
def serve_archive(path: Path):
    """Sparkle accepts HTTP(S) only. Expose one file for this install cycle."""
    route = "/" + secrets.token_urlsafe(32) + "/Peach" + path.suffix

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.path != route:
                self.send_error(404)
                return
            with path.open("rb") as archive:
                self.send_response(200)
                self.send_header("Content-Type", "application/octet-stream")
                self.send_header("Content-Length", str(path.stat().st_size))
                self.end_headers()
                shutil.copyfileobj(archive, self.wfile)

        def log_message(self, *args):
            pass

    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        Thread(target=server.serve_forever, kwargs={"poll_interval": 0.05}, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{server.server_port}{route}"
        finally:
            server.shutdown()
