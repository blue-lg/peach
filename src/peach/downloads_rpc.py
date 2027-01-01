"""Transmission 和 aria2 的磁力任务。HTTP 只访问已配置的 RPC 入口。"""
from __future__ import annotations

import hashlib
from dataclasses import replace
from pathlib import PurePosixPath
from functools import wraps

import httpx

from .downloads import (
    DONE, ERROR, MISSING, RUNNING, DownloadError, RemoteStatus, local_target_relative,
)


class RpcError(DownloadError):
    def __init__(self, client, reason):
        self.reason = reason
        super().__init__("rejected", "errors.downloadRpc.rejected", {"client": client})


def content_root(paths):
    """下载器返回的相对文件列表必须落在同一个种子根下。"""
    roots = set()
    relative = []
    for path in paths:
        parts = PurePosixPath(path.replace("\\", "/")).parts
        if not parts or parts[0] == "/" or ":" in parts[0] or ".." in parts:
            raise DownloadError("mismatch", "errors.downloadRpc.invalidFiles")
        relative.append("/".join(parts))
        roots.add(parts[0])
    if len(roots) != 1:
        raise DownloadError("mismatch", "errors.downloadRpc.invalidFiles")
    return relative[0] if len(relative) == 1 else roots.pop()


def rpc_reply(method):
    """畸形 RPC 回包交给下载服务报告，不让解码异常中断其他任务。"""
    @wraps(method)
    def checked(self, *args):
        try:
            return method(self, *args)
        except (KeyError, TypeError, AttributeError, IndexError, ValueError):
            raise DownloadError("config", "errors.downloadRpc.invalidReply", {"client": self.label}) from None
    return checked


class RpcProvider:
    def __init__(self, config, *, transport=None):
        self.config = config
        self.transport = transport

    def _post(self, body, headers=None):
        address = self.config["address"] + self.endpoint
        auth = None
        if self.key == "transmission" and self.config.get("username"):
            auth = (self.config["username"], self.config.get("password", ""))
        try:
            with httpx.Client(transport=self.transport, timeout=15, trust_env=False, auth=auth) as http:
                response = http.post(address, json=body, headers=headers)
                if self.key == "transmission" and response.status_code == 409:
                    session = response.headers.get("X-Transmission-Session-Id")
                    if session:
                        self.session = session
                        response = http.post(address, json=body, headers={"X-Transmission-Session-Id": session})
        except httpx.HTTPError:
            raise DownloadError("network", "errors.downloadRpc.unreachable", {"client": self.label}) from None
        if response.status_code >= 500:
            raise DownloadError("network", "errors.downloadRpc.unreachable", {"client": self.label})
        if not response.is_success and not (self.key == "aria2" and response.status_code == 400):
            raise DownloadError("config", "errors.downloadRpc.http", {"client": self.label, "status": response.status_code})
        try:
            data = response.json()
            if isinstance(data, dict):
                return data
        except ValueError:
            pass
        raise DownloadError("config", "errors.downloadRpc.invalidReply", {"client": self.label})

    def landed(self, task):
        return self.status(task).state == DONE


class TransmissionProvider(RpcProvider):
    key = "transmission"
    label = "Transmission"
    endpoint = "/transmission/rpc"
    session = ""
    fields = ["hashString", "name", "downloadDir", "status", "error", "percentDone", "metadataPercentComplete", "files"]

    def call(self, method, **arguments):
        result = self._post({"method": method, "arguments": arguments}, {"X-Transmission-Session-Id": self.session})
        if result.get("result") != "success" or not isinstance(result.get("arguments"), dict):
            raise RpcError(self.label, result.get("result"))
        return result["arguments"]

    @rpc_reply
    def check(self):
        session = self.call("session-get")
        return str(session["version"]), str(session.get("download-dir", ""))

    def lookup(self, info_hash):
        rows = self.call("torrent-get", ids=[info_hash], fields=self.fields)["torrents"]
        item = next((r for r in rows if str(r.get("hashString")).lower() == info_hash.lower()), None)
        if item is None:
            return RemoteStatus(MISSING)
        progress = float(item["percentDone"])
        state = RUNNING
        name = item["name"]
        if item["error"] == 3:
            state = ERROR
        elif progress >= 1 and item["metadataPercentComplete"] >= 1 and item["status"] in (0, 5, 6):
            files = item["files"]
            if files and all(f["bytesCompleted"] == f["length"] for f in files):
                state, name = DONE, content_root(f["name"] for f in files)
            else:
                state = ERROR
        return RemoteStatus(state, info_hash, name, progress, target=item["downloadDir"],
                            message_code="errors.downloadRpc.incomplete" if state == ERROR else "")

    @rpc_reply
    def submit(self, magnet, target):
        result = self.call("torrent-add", filename=magnet.uri, **{"download-dir": target, "paused": False})
        if "torrent-duplicate" in result:
            return replace(self.lookup(magnet.info_hash), adopted=True)
        added = result.get("torrent-added") or {}
        if str(added.get("hashString", "")).lower() != magnet.info_hash.lower():
            raise DownloadError("rejected", "errors.downloadRpc.invalidReply", {"client": self.label})
        return RemoteStatus(RUNNING, magnet.info_hash, added.get("name") or magnet.name)

    @rpc_reply
    def status(self, task):
        return self.lookup(task.info_hash)

    @rpc_reply
    def cancel(self, task):
        self.call("torrent-remove", ids=[task.info_hash], **{"delete-local-data": False})


class Aria2Provider(RpcProvider):
    key = "aria2"
    label = "aria2"
    endpoint = "/jsonrpc"
    fields = ["gid", "infoHash", "status", "totalLength", "completedLength", "dir", "bittorrent", "files", "followedBy", "seeder"]

    def call(self, method, *params):
        secret = self.config.get("password")
        args = [f"token:{secret}", *params] if secret else list(params)
        data = self._post({"jsonrpc": "2.0", "id": "peach", "method": "aria2." + method, "params": args})
        if isinstance(data.get("error"), dict):
            reason = str(data["error"].get("message", ""))
            if reason.lower() == "unauthorized":
                raise DownloadError("config", "errors.downloadRpc.rejected", {"client": self.label})
            raise RpcError(self.label, reason)
        if "result" not in data:
            raise DownloadError("config", "errors.downloadRpc.invalidReply", {"client": self.label})
        return data["result"]

    @rpc_reply
    def check(self):
        version = self.call("getVersion")
        if "BitTorrent" not in version["enabledFeatures"]:
            raise DownloadError("config", "errors.downloadRpc.noBitTorrent")
        return version["version"], self.call("getGlobalOption").get("dir", "")

    def item(self, gid):
        try:
            return self.call("tellStatus", gid, self.fields)
        except RpcError as error:
            if error.reason == f"GID {gid} is not found":
                return None
            raise

    def transfer(self, row, info_hash):
        if row and row.get("followedBy"):
            child = self.item(row["followedBy"][0])
            if not child:
                return None
            row = child
        if row and row.get("infoHash") and row["infoHash"].lower() != info_hash.lower():
            raise DownloadError("mismatch", "errors.downloadRpc.wrongTorrent")
        return row

    def find(self, info_hash):
        def match(rows):
            return next((r for r in rows if r.get("infoHash", "").lower() == info_hash.lower()
                         and r.get("status") not in {"removed", "error"}), None)
        row = match(self.call("tellActive", self.fields))
        for method in ("tellWaiting", "tellStopped"):
            offset = 0
            while not row:
                page = self.call(method, offset, 256, self.fields)
                row = match(page)
                if len(page) < 256:
                    break
                offset += len(page)
        return self.transfer(row, info_hash)

    def describe(self, item):
        if not item or item["status"] == "removed":
            return RemoteStatus(MISSING)
        total, completed = int(item["totalLength"]), int(item["completedLength"])
        name = (item.get("bittorrent", {}).get("info") or {}).get("name", "")
        state = RUNNING
        if item["status"] == "error":
            state = ERROR
        elif item["status"] == "complete" or item.get("seeder") == "true":
            files = item.get("files", [])
            if name and files and total > 0 and all(f["length"] == f["completedLength"] for f in files):
                try:
                    name = content_root(local_target_relative(f["path"], item["dir"]).as_posix() for f in files)
                except ValueError:
                    raise DownloadError("mismatch", "errors.downloadRpc.invalidFiles") from None
                state = DONE
            elif name:
                state = ERROR
            # 磁力元数据任务可能先完成，文件任务稍后才出现在 followedBy 中。
        return RemoteStatus(state, item["gid"], name, completed / total if total else 0,
                            target=item["dir"], message_code="errors.downloadRpc.incomplete" if state == ERROR else "")

    @rpc_reply
    def submit(self, magnet, target):
        # addUri 的响应丢失时，仍能定位同一笔正在获取磁力元数据的任务。
        gid = hashlib.sha256(magnet.info_hash.encode("ascii")).hexdigest()[:16]
        gid = gid if int(gid, 16) else "0000000000000001"
        owned = self.item(gid)
        if owned and owned.get("infoHash") and owned["infoHash"].lower() != magnet.info_hash.lower():
            raise DownloadError("mismatch", "errors.downloadRpc.wrongTorrent")
        if owned and owned["status"] in {"error", "removed"}:
            self.call("removeDownloadResult", gid)
            owned = None
        item = self.transfer(owned, magnet.info_hash) or self.find(magnet.info_hash)
        if item:
            return replace(self.describe(item), adopted=True)
        gid = self.call("addUri", [magnet.uri], {"dir": target, "gid": gid})
        return RemoteStatus(RUNNING, gid, magnet.name)

    def _current(self, task):
        row = self.item(task.remote_id) if task.remote_id else None
        return self.transfer(row, task.info_hash) or self.find(task.info_hash)

    @rpc_reply
    def status(self, task):
        return self.describe(self._current(task))

    @rpc_reply
    def cancel(self, task):
        row = self._current(task)
        if row and row["status"] not in {"removed", "complete", "error"}:
            self.call("remove", row["gid"])


RPC_PROVIDERS = {provider.key: provider for provider in (TransmissionProvider, Aria2Provider)}

