"""在 Peach 进程用户的标准下载器配置中读取表单建议，不连接下载器。"""
import configparser
import ipaddress
import json
import os
import plistlib
import re
import sys
from pathlib import Path, PurePosixPath, PureWindowsPath
from xml.parsers.expat import ExpatError

from .user_messages import UserValueError


def configuration_paths(client):
    home = Path.home()
    xdg = Path(os.environ.get("XDG_CONFIG_HOME") or home / ".config")
    if client == "qbittorrent":
        if sys.platform == "win32":
            yield Path(os.environ.get("APPDATA") or home / "AppData/Roaming") / "qBittorrent/qBittorrent.ini"
        elif sys.platform == "darwin":
            yield xdg / "qBittorrent/qBittorrent.ini"
            yield xdg / "qBittorrent/qBittorrent.conf"
        else:
            yield xdg / "qBittorrent/qBittorrent.conf"
            if sys.platform.startswith("linux"):
                yield home / ".var/app/org.qbittorrent.qBittorrent/config/qBittorrent/qBittorrent.conf"
                yield home / "snap/qbittorrent-arnatious/current/.config/qBittorrent/qBittorrent.conf"
    elif client == "aria2":
        aria_home = Path(os.environ.get("HOME") or home)
        yield aria_home / ".aria2/aria2.conf"
        yield Path(os.environ.get("XDG_CONFIG_HOME") or aria_home / ".config") / "aria2/aria2.conf"
    elif client == "transmission":
        if os.environ.get("TRANSMISSION_HOME"):
            yield Path(os.environ["TRANSMISSION_HOME"]) / "settings.json"
        if sys.platform == "darwin":
            yield home / "Library/Preferences/org.m0k.transmission.plist"
        base = Path(os.environ.get("LOCALAPPDATA") or home / "AppData/Local") if sys.platform == "win32" else xdg
        yield base / "transmission/settings.json"
        yield base / "transmission-daemon/settings.json"
    else:
        raise UserValueError("errors.webDownloads.unknownChannel", {"key": client})


def _flag(value):
    if value is None:
        return None
    text = str(value).lower()
    if text in {"true", "false"}:
        return text == "true"
    raise ValueError("invalid boolean")


def _address(host, port, secure=False):
    if host == "localhost":
        host = "127.0.0.1"
    ip = ipaddress.ip_address("127.0.0.1" if host in {"", "*", "0.0.0.0"} else host)
    if ip.version == 6:
        ip = f"[{'::1' if ip.is_unspecified else ip}]"
    if not str(port).isdecimal() or not 0 < int(port) <= 65535:
        raise ValueError("invalid port")
    return f"{'https' if secure else 'http'}://{ip}:{int(port)}"


def _qbittorrent(path):
    conf = configparser.ConfigParser(interpolation=None, strict=False, delimiters=("=",))
    conf.read_string(path.read_text(encoding="utf-8-sig"))
    prefs = conf["Preferences"] if conf.has_section("Preferences") else {}
    session = conf["BitTorrent"] if conf.has_section("BitTorrent") else {}
    # QSettings 在 INI 中用反斜杠分隔键，值里的反斜杠则需要反转义。
    dest = session.get(r"Session\DefaultSavePath", prefs.get(r"Downloads\SavePath", ""))
    dest = re.sub(r"\\\\|\\x([0-9a-fA-F]{1,4})", lambda m: chr(int(m[1], 16)) if m[1] else "\\", dest.strip('"'))
    dest = dest.encode("utf-16", errors="surrogatepass").decode("utf-16")
    address = _address(prefs.get(r"WebUI\Address", "*"), prefs.get(r"WebUI\Port", 8080),
                       _flag(prefs.get(r"WebUI\HTTPS\Enabled")))
    return address, prefs.get(r"WebUI\Username", "admin"), dest, _flag(prefs.get(r"WebUI\Enabled"))


def _transmission(path):
    if path.suffix == ".plist":
        with path.open("rb") as file:
            conf = plistlib.load(file)
        return (_address("127.0.0.1", conf.get("RPCPort", 9091)), conf.get("RPCUsername", ""),
                conf.get("DownloadFolder", ""), _flag(conf.get("RPC")))
    conf = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(conf, dict):
        raise ValueError("expected settings object")

    def get(key, default=None):
        return conf.get(key, conf.get(key.replace("_", "-"), default))

    host = get("rpc_bind_address", "0.0.0.0")
    # 当前适配器使用 Transmission 标准 HTTP RPC 路径。
    address = ""
    if not host.startswith("unix:") and get("rpc_url", "/transmission/") == "/transmission/":
        address = _address(host, get("rpc_port", 9091))
    return address, get("rpc_username", ""), get("download_dir", ""), _flag(get("rpc_enabled"))


def _aria2(path):
    allowed = {"dir", "enable-rpc", "rpc-listen-port", "rpc-secure"}
    conf = {}
    with path.open(encoding="utf-8-sig") as file:
        for line in file:
            key, separator, value = line.strip().partition("=")
            if key in allowed and separator:
                conf[key] = value
    return (_address("127.0.0.1", conf.get("rpc-listen-port", 6800), _flag(conf.get("rpc-secure"))),
            "", conf.get("dir", ""), _flag(conf.get("enable-rpc")))


_READERS = {"qbittorrent": _qbittorrent, "transmission": _transmission, "aria2": _aria2}


def detect(client):
    """未发现配置与文件损坏分别返回；只公开地址、账号、绝对目录与启用状态。"""
    for path in configuration_paths(client):
        try:
            address, username, directory, enabled = _READERS[client](path)
            if not isinstance(username, str) or not isinstance(directory, str):
                raise ValueError("invalid text field")
            if directory.startswith("~/"):
                directory = str(Path.home() / directory[2:])
            if not (PureWindowsPath(directory).is_absolute() or PurePosixPath(directory).is_absolute()):
                directory = ""
            return {"found": True, "address": address, "username": username,
                    "save_path": directory, "rpc_enabled": enabled}
        except FileNotFoundError:
            continue
        except (OSError, ValueError, TypeError, AttributeError, configparser.Error, plistlib.InvalidFileException, ExpatError):
            raise UserValueError("errors.downloadRpc.detectFailed") from None
    return {"found": False, "address": "", "username": "", "save_path": "", "rpc_enabled": None}

