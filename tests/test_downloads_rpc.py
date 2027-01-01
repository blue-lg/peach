"""本地下载器协议边界与落地判据。"""
import json
import plistlib
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest.mock import patch

import httpx

from peach.downloads import DONE, MISSING, DownloadError, parse_magnet
from peach.downloads_local_detection import detect
from peach.downloads_rpc import Aria2Provider, TransmissionProvider
from peach.user_messages import UserValueError


HASH = "a" * 40
ADDRESS = "http://127.0.0.1:18080"
MAGNET = parse_magnet(f"magnet:?xt=urn:btih:{HASH}")


class TransmissionTests(unittest.TestCase):
    def test_session_challenge_and_duplicate_keep_the_actual_content_name(self):
        calls = []

        def respond(request):
            if request.headers.get("X-Transmission-Session-Id") != "fixture-session":
                return httpx.Response(409, headers={"X-Transmission-Session-Id": "fixture-session"})
            body = json.loads(request.content)
            calls.append(body["method"])
            if body["method"] == "torrent-add":
                result = {"torrent-duplicate": {"hashString": HASH}}
            else:
                result = {"torrents": [{"hashString": HASH, "name": "display title", "downloadDir": "/media",
                    "status": 6, "error": 0, "percentDone": 1, "metadataPercentComplete": 1,
                    "files": [{"name": "movie.mp4", "length": 10, "bytesCompleted": 10}]}]}
            return httpx.Response(200, json={"result": "success", "arguments": result})

        client = TransmissionProvider({"address": ADDRESS}, transport=httpx.MockTransport(respond))
        status = client.submit(MAGNET, "/media")
        self.assertEqual((status.state, status.adopted, status.name), (DONE, True, "movie.mp4"))
        self.assertEqual(calls, ["torrent-add", "torrent-get"])


class AriaTests(unittest.TestCase):
    def test_missing_gid_is_an_rpc_error_inside_http_400(self):

        def respond(request):
            method = json.loads(request.content)["method"]
            if method == "aria2.tellStatus":
                return httpx.Response(400, json={"error": {"code": 1, "message": "GID ab is not found"}})
            return httpx.Response(200, json={"result": []})

        client = Aria2Provider({"address": ADDRESS}, transport=httpx.MockTransport(respond))
        self.assertEqual(client.status(SimpleNamespace(remote_id="ab", info_hash=HASH)).state, MISSING)

    def test_metadata_job_follows_file_transfer_and_preserves_seed_files(self):
        calls = []

        def respond(request):
            data = json.loads(request.content)
            args = data["params"]
            self.assertEqual(args[0], "token:fixture")
            calls.append((data["method"], args[1]))
            result = {"gid": "ab", "followedBy": ["cd"]} if args[1] == "ab" else {
                "status": "active", "gid": "cd", "infoHash": HASH, "seeder": "true",
                "completedLength": "10", "totalLength": "10", "dir": "/tmp/sample",
                "bittorrent": {"info": {"name": "shown title"}},
                "files": [{"path": "/tmp/sample/real.mp4", "length": "10", "completedLength": "10"}]}
            return httpx.Response(200, json={"result": result})

        client = Aria2Provider({"address": ADDRESS, "password": "fixture"}, transport=httpx.MockTransport(respond))
        task = SimpleNamespace(remote_id="ab", info_hash=HASH)
        state = client.status(task)
        self.assertEqual((state.state, state.remote_id, state.name), (DONE, "cd", "real.mp4"))
        client.cancel(task)
        self.assertEqual(calls[-1], ("aria2.remove", "cd"))

    def test_malformed_progress_is_reported_as_a_channel_error(self):
        client = Aria2Provider({"address": ADDRESS}, transport=httpx.MockTransport(
            lambda request: httpx.Response(200, json={"result": {"gid": "ab", "status": "active"}})))
        with self.assertRaises(DownloadError):
            client.status(SimpleNamespace(remote_id="ab", info_hash=HASH))


class LocalConfigurationTests(unittest.TestCase):
    def test_suggestions_from_native_formats_omit_secrets(self):
        samples = [
            ("qbittorrent", "qBittorrent.ini", (
                "[Preferences]\nWebUI\\Port=8180\nWebUI\\Username=local\nWebUI\\Password_PBKDF2=hidden\n"
                "WebUI\\HTTPS\\Enabled=true\n[BitTorrent]\nSession\\DefaultSavePath=D:/Films\n"
            ).encode(), ("https://127.0.0.1:8180", "local", "D:/Films", None)),
            ("transmission", "settings.json", json.dumps({"rpc_port": 9191, "rpc_enabled": True,
             "rpc_username": "local", "rpc_password": "hidden", "download_dir": "/library"}).encode(),
             ("http://127.0.0.1:9191", "local", "/library", True)),
            ("transmission", "settings.json", b'{"rpc-port":9092,"rpc-enabled":false,"rpc-bind-address":"::"}',
             ("http://[::1]:9092", "", "", False)),
            ("transmission", "prefs.plist", plistlib.dumps({"RPC": True, "RPCPort": 9093, "DownloadFolder": "/films"},
             fmt=plistlib.FMT_BINARY), ("http://127.0.0.1:9093", "", "/films", True)),
            ("aria2", "aria2.conf", b"rpc-listen-port=6802\nenable-rpc=true\nrpc-secret=hidden\ndir=relative\n",
             ("http://127.0.0.1:6802", "", "", True)),
        ]
        with TemporaryDirectory() as root:
            for key, name, contents, (address, username, folder, enabled) in samples:
                with self.subTest(client=key, name=name):
                    config = Path(root) / name
                    config.write_bytes(contents)
                    with patch("peach.downloads_local_detection.configuration_paths", return_value=[config]):
                        self.assertEqual(detect(key), {"found": True, "address": address, "username": username,
                                         "save_path": folder, "rpc_enabled": enabled})
                    self.assertEqual(config.read_bytes(), contents)

    def test_unreadable_profile_is_distinct_from_missing(self):
        with TemporaryDirectory() as root:
            config = Path(root) / "settings.json"
            with patch("peach.downloads_local_detection.configuration_paths", return_value=[config]):
                self.assertFalse(detect("transmission")["found"])
                config.write_text("{", encoding="utf-8")
                with self.assertRaises(UserValueError):
                    detect("transmission")
