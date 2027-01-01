"""云下载的 Web 一侧：装配服务、任务列表与提交取消、设置页的保存与检查。

任务列表与提交挂在 `web_router` 的 `/api/downloads*` 下；设置页那几条（含凭据）在
`routes_configuration`，只放行本机连接。凭据值不出现在任何响应里，只报存没存过。
"""
from __future__ import annotations

from dataclasses import replace
from pathlib import Path, PureWindowsPath

from . import download_profiles
from .downloads import (
    CLOUDDRIVE_CREDENTIAL, MAX_WAIT_HOURS, PIKPAK_CREDENTIAL, QBITTORRENT_CREDENTIAL,
    DownloadError, DownloadService, Landing, OfflineProvider, Problem, clean_address,
    normalise_target, problem_codes, submit_offline_download,
)
from .follow_secrets import CredentialError, CredentialStore
from .repository import LedgerDatabase
from .user_messages import UserFacingError, UserValueError, message_fields


def _values(credentials: CredentialStore, provider: str) -> dict:
    try:
        credential = credentials.load(provider)
    except CredentialError as error:
        raise DownloadError("config", "errors.webDownloads.credentialsUnreadable", {"error": str(error)}) from None
    return dict(credential.values) if credential else {}


def build_download_service(*, database: LedgerDatabase, state_root: Path,
                           credentials: CredentialStore, push_discovery,
                           available: bool, after_ingest=None) -> DownloadService:
    """按 provider 键现取客户端，地址与凭据在设置页改了立刻生效。

    PikPak 浏览器登录挂在 `service.pikpak_browser` 上：profile 放在凭据根下 `browser-pikpak/`，
    登录完成后叫醒对账线程。
    """
    from .downloads_clouddrive import CloudDriveProvider, verify_account
    from .downloads_pikpak import PikPakProvider
    from .downloads_pikpak_browser import BrowserLogin, profile_dir
    from .downloads_qbittorrent import QbittorrentProvider
    from .downloads_rpc_settings import RPC_PROVIDERS, read_client

    holder: dict[str, DownloadService] = {}

    def providers(key: str) -> OfflineProvider:
        if key == "115" or key.startswith("clouddrive:"):
            address = holder["service"].config.clouddrive_address
            values = download_profiles.active(credentials, "clouddrive2", address)
            verify_account(address, values.get("username") if values.get("token") else "")
            return CloudDriveProvider(address, values.get("token", ""))
        if key == "pikpak":
            return PikPakProvider(lambda: _values(credentials, PIKPAK_CREDENTIAL),
                                  persist=lambda values: credentials.save(PIKPAK_CREDENTIAL, values))
        if key in RPC_PROVIDERS:
            values = read_client(credentials, key)
            if not values.get("address"):
                raise DownloadError("config", "errors.webDownloads.unknownChannel", {"key": key})
            return RPC_PROVIDERS[key](values)
        if key == "qbittorrent":
            config = holder["service"].config
            values = download_profiles.active(credentials, "qbittorrent", config.qbittorrent_address)
            return QbittorrentProvider(config.qbittorrent_address,
                                       str(values.get("username", "")),
                                       str(values.get("password", "")))
        raise DownloadError("config", "errors.webDownloads.unknownChannel", {"key": key})

    service = DownloadService(database=database, state_root=state_root, credentials=credentials,
                              providers=providers, landing=Landing(push_discovery),
                              available=available, after_ingest=after_ingest)
    holder["service"] = service
    from .downloads_channels import LibraryChannels
    from .settings_file import active
    service.channel_catalog = LibraryChannels(service, lambda: active().library_names)
    service.landing.channel_catalog = service.channel_snapshot
    service.pikpak_browser = BrowserLogin(
        profile_dir(Path(credentials.root).parent),
        persist=lambda values: credentials.save(PIKPAK_CREDENTIAL, values), on_done=service.wake)
    return service


def _service(contract) -> DownloadService:
    service = getattr(contract, "downloads", None)
    if service is None:
        raise UserValueError("api.downloads.disabled")
    return service


# ---------------------------------------------------------------- 任务列表与提交


def q_downloads(contract, args) -> dict:
    try:
        limit = int(args.get("limit") or 100)
    except (TypeError, ValueError):
        limit = 100
    before = args.get("before_id")
    try:
        before_id = int(before) if before is not None else None
    except (TypeError, ValueError):
        raise UserValueError("api.downloads.invalidCursor") from None
    if before_id is not None and before_id < 1:
        raise UserValueError("api.downloads.invalidCursor")
    page = int(args.get('page') or 1)
    if page < 1 or (before_id is not None and page != 1):
        raise UserValueError("api.downloads.invalidPage")
    snapshot = _service(contract).snapshot(limit, before_id=before_id, page=page, q=str(args.get("q") or ""),
                                           reconciliation=args.get("reconciliation") == "1")
    _attach_library_artwork(contract, snapshot["tasks"])
    return snapshot


def _attach_library_artwork(contract, tasks: list[dict]) -> None:
    """已入库任务复用本机馆藏封面与人物资料；不发起远端取图。"""
    from .catalog_rules import same_release_code
    from .web_catalog import attach_artwork_fields, attach_card_performers

    ids = sorted({task["asset_id"] for task in tasks if task["state"] == "ingested" and task["asset_id"]})
    assets = {}
    if ids:
        with contract.read_connection() as connection:
            rows = connection.execute(
                f"SELECT id,code FROM asset WHERE id IN ({','.join('?' for _ in ids)})", ids).fetchall()
        assets = {row["id"]: dict(row) for row in rows}
        attach_card_performers(contract, list(assets.values()))
        for asset in assets.values():
            attach_artwork_fields(contract, asset)
    for task in tasks:
        asset = assets.get(task["asset_id"]) if task["state"] == "ingested" else None
        if asset and task["display_code"] and asset["code"] and not same_release_code(task["display_code"], asset["code"]):
            asset = None
        task["artwork"] = asset


def w_download_submit(contract, body) -> dict:
    if not isinstance(body, dict):
        raise UserValueError("api.downloads.bodyNotObject")
    return submit_offline_download(
        _service(contract), magnet=str(body.get("magnet") or ""),
        provider=str(body.get("provider") or ""), target=body.get("target") or None,
        code=body.get("code"), title=body.get("title"), origin=body.get("origin") or "paste")


def w_download_cancel(contract, body) -> dict:
    if not isinstance(body, dict) or not str(body.get("id") or "").isdigit():
        raise UserValueError("api.downloads.missingTaskId")
    task = _service(contract).cancel(int(body["id"]))
    return {"ok": True, "task": task.payload()}


def w_download_postprocess(contract, body) -> dict:
    if not isinstance(body, dict) or not str(body.get("id") or "").isdigit():
        raise UserValueError("api.downloads.missingTaskId")
    task = _service(contract).retry_postprocess(int(body["id"]))
    return {"ok": True, "task": task.payload()}


# ---------------------------------------------------------------- 设置页


def _local_roots(declared_roots) -> list[dict]:
    from .settings_file import SettingsFileError, active
    try:
        names = {str(key).casefold(): value for key, value in active().library_names.items()}
    except SettingsFileError:
        names = {}
    return [{"root": root,
             "label": names.get(str(root).casefold()) or PureWindowsPath(root).name or root}
            for root in declared_roots.get("local", ())]


def settings_payload(service: DownloadService, declared_roots, *, local_only=False) -> dict:
    """设置页那一块的形状。读接口和每条写接口都回这一份，页面整块替换本地状态。"""
    from .downloads_pikpak import account
    credentials = service.credentials
    problems = list(getattr(service.config, "problems", ()))
    try:
        pikpak = account(_values(credentials, PIKPAK_CREDENTIAL))
    except DownloadError:
        pikpak = account(None)
        problems.append(Problem("labels.downloadsChannels.pikpakSignInUnreadable"))
    try:
        token_set = "token" in credentials.describe(CLOUDDRIVE_CREDENTIAL)["fields"]
    except CredentialError:
        token_set = False
        problems.append(Problem("labels.downloadsChannels.clouddriveTokenUnreadable"))
    try:
        qbittorrent_values = _values(credentials, QBITTORRENT_CREDENTIAL)
    except DownloadError:
        qbittorrent_values = {}
        problems.append(Problem("labels.downloadsChannels.qbittorrentCredentialsUnreadable"))
    from .downloads_rpc_settings import RPC_PROVIDERS, public_client, read_client
    local_clients = {}
    for key in RPC_PROVIDERS:
        try:
            local_clients[key] = public_client(read_client(credentials, key))
        except DownloadError as error:
            problems.append(Problem.of(error))
    login = _browser_login(service)
    channels = (service.channel_catalog.local_snapshot() if local_only and hasattr(getattr(service, "channel_catalog", None), "local_snapshot")
                else service.channel_snapshot())
    config = service.config
    problems = list(dict.fromkeys((*problems, *channels.get("problems", ()))))
    return {
        "available": service.available,
        "media_sources": [key for key, roots in declared_roots.items() if roots],
        "config": config.payload(),
        "token_set": token_set,
        "pikpak": pikpak,
        "pikpak_browser": {"available": login is not None and login.available(),
                           **(login.status() if login is not None else {"state": "idle", "message": ""})},
        "pikpak_roots": list(declared_roots.get("pikpak", ())),
        "local_roots": _local_roots(declared_roots),
        "local_clients": local_clients,
        "local_client_detection": service.available,
        "qbittorrent": {
            "address": config.qbittorrent_address,
            "save_path": config.qbittorrent_save_path,
            "media_root": config.qbittorrent_media_root,
            "username": str(qbittorrent_values.get("username", "")),
            "password_set": bool(qbittorrent_values.get("password")),
        },
        "providers": channels["providers"],
        "problems": problems,
        "problem_codes": problem_codes(problems),
        "max_wait_hours": MAX_WAIT_HOURS,
    }


def configure_local_client(service, roots, key, action, body):
    from . import downloads_rpc_settings as rpc
    if key not in download_profiles.CLIENTS:
        raise UserValueError("errors.webDownloads.unknownChannel", {"key": key})
    if action == "profile":
        return rpc.public_profile(service, key, body)
    if action == "forget" and key != "clouddrive2":
        rpc.forget_password(service, key, body)
    elif key == "qbittorrent" and action == "save":
        return save_settings(service, body, roots, section=key)
    elif key in rpc.RPC_PROVIDERS and action in {"save", "check"}:
        report = rpc.configure_rpc(service, roots, key, action, body)
        if report is not None:
            return report
    else:
        raise UserValueError("errors.webDownloads.unknownChannel", {"key": key})
    return settings_payload(service, roots, local_only=True)


def _cloud_credentials(service, config, body, info):
    cloud_owner = str(info.UserName) if info else ""
    previous = download_profiles.current(service, "clouddrive2")
    download_profiles.remember(service.credentials, "clouddrive2", previous)
    profile = download_profiles.cloud_profile(service, config.clouddrive_address, cloud_owner)
    token = str(body.get("token") or "").strip() or profile.get("token", "")
    if body.get("clear_token") is True:
        token = ""
    # 地址和账号未改且临时离线时，保存其他设置保留已授权凭据；不会用它向未知目标发请求。
    same_endpoint = download_profiles.origin(previous.get("address")) == download_profiles.origin(config.clouddrive_address)
    if info is None and same_endpoint and not body.get("clear_token") and not body.get("token"):
        token = previous.get("token", "")
        cloud_owner = previous.get("username", "")
    return {"address": config.clouddrive_address, "token": token, "username": cloud_owner}


def _qbittorrent_credentials(service, config, body):
    previous = download_profiles.current(service, "qbittorrent")
    download_profiles.remember(service.credentials, "qbittorrent", previous)
    username = body.get("qbittorrent_username")
    username = str(username).strip() if username is not None else None
    profile = download_profiles.lookup(service, "qbittorrent", config.qbittorrent_address, username)
    password = str(body.get("qbittorrent_password") or profile.get("password", ""))
    if body.get("clear_qbittorrent_password") is True:
        password = ""
    return {"address": config.qbittorrent_address,
            "username": profile.get("username", "") if username is None else username,
            "password": password}


def _persist_settings(service, config, updates):
    # 旧版无地址标记的凭据先绑定当前目标。中断或重试时不会向另一台主机发送旧凭据。
    for key in updates:
        previous = download_profiles.current(service, key)
        address = previous.get("address", "")
        if address and download_profiles.origin(address) != download_profiles.origin(updates[key]["address"]):
            service.credentials.clear("download-" + key)
    service.settings._write(config)
    service.config = config
    for key, values in updates.items():
        service.credentials.save("download-" + key, values)
        download_profiles.remember(service.credentials, key, download_profiles.current(service, key))


def _cloud_save_report(service, config, body):
    from .downloads_clouddrive import empty_report
    try:
        report = check_clouddrive(service, {
            "clouddrive_address": config.clouddrive_address,
            "target": config.targets.get("115", ""), "pikpak_root": config.pikpak_root,
            "pikpak_account": body.get("pikpak_account") is True})
    except DownloadError as error:
        report = empty_report(config.clouddrive_address, [Problem.of(error)])
    suggested = report.get("suggested_target")
    if not config.targets.get("115") and suggested and suggested.get("exists"):
        with service._settings_lock:
            latest = service.config
            if latest.clouddrive_address == config.clouddrive_address and latest.targets == config.targets:
                updated = replace(latest, targets={**latest.targets, "115": suggested["path"]})
                service.settings._write(updated)
                service.config = updated
                download_profiles.remember(service.credentials, "clouddrive2", download_profiles.current(service, "clouddrive2"))
    return report


def _qbittorrent_save_report(service, config, values, declared_roots):
    if not all((config.qbittorrent_address, config.qbittorrent_save_path, config.qbittorrent_media_root)):
        return None
    qbittorrent_report = check_qbittorrent(service, {
        "qbittorrent_address": config.qbittorrent_address,
        "qbittorrent_username": values["username"]}, declared_roots)
    if qbittorrent_report["ok"] and not values["password"]:
        with service._settings_lock:
            current = download_profiles.current(service, "qbittorrent")
            if current.get("address") == config.qbittorrent_address and not current.get("password") and (
                    current.get("username", "") == values["username"]):
                service.credentials.save(QBITTORRENT_CREDENTIAL, {**values, "anonymous": "true"})
    return qbittorrent_report


def save_settings(service: DownloadService, body: dict, declared_roots, section="legacy") -> dict:
    """云端和本地分别保存、检查；旧客户端仍可用原入口同时提交所有字段。"""
    if not isinstance(body, dict):
        raise UserValueError("api.downloads.settingsNotObject")
    cloud = section != "qbittorrent"
    qb = section == "qbittorrent" or (section == "legacy" and any(
        key.startswith("qbittorrent_") or key == "clear_qbittorrent_password" for key in body))
    from .downloads_clouddrive import public_info
    cloud_address = clean_address(body.get("clouddrive_address", service.config.clouddrive_address)) if cloud else ""
    info = public_info(cloud_address) if cloud_address else None
    with service._settings_lock:
        old = service.config
        combined = {**old.payload(), **body}
        config = old
        if cloud:
            config = service.settings.section(combined, declared_roots, old, "cloud")
        if qb:
            config = service.settings.section(combined, declared_roots, config, "qbittorrent")
            if section == "qbittorrent" and config.qbittorrent_address:
                if not config.qbittorrent_save_path:
                    raise UserValueError("errors.downloadRpc.directory")
                if not config.qbittorrent_media_root:
                    raise UserValueError("labels.downloadsQbittorrent.mediaRootMissing")
        updates = {}
        if cloud:
            updates["clouddrive2"] = _cloud_credentials(service, config, body, info)
        if qb:
            updates["qbittorrent"] = _qbittorrent_credentials(service, config, body)
        _persist_settings(service, config, updates)
    report = None
    if cloud and "token" in service.credentials.describe(CLOUDDRIVE_CREDENTIAL)["fields"]:
        report = _cloud_save_report(service, config, body)
    qbittorrent_report = _qbittorrent_save_report(service, config, updates["qbittorrent"], declared_roots) if qb else None
    return {**settings_payload(service, declared_roots, local_only=not cloud), "report": report,
            "qbittorrent_report": qbittorrent_report}


def check_qbittorrent(service: DownloadService, body: dict, declared_roots) -> dict:
    """检查 qBittorrent 地址、账号与路径映射；只登录读版本，不提交任务。"""
    from .downloads_clouddrive import add_problem
    from .downloads_qbittorrent import check
    body = body if isinstance(body, dict) else {}
    config = service.config
    report = {
        "ok": False,
        "address": str(body.get("qbittorrent_address", config.qbittorrent_address) or "").strip(),
        "version": "", "webapi_version": "", "save_path": "", "media_root": "",
        "problems": [], "problem_codes": [],
    }
    try:
        report["address"] = clean_address(report["address"], "qBittorrent")
        report["save_path"] = str(body.get("qbittorrent_save_path", config.qbittorrent_save_path) or "").strip()
        report["media_root"] = str(body.get("qbittorrent_media_root", config.qbittorrent_media_root) or "").strip()
    except UserFacingError as error:
        add_problem(report, Problem.of(error))
    if not report["address"]:
        add_problem(report, Problem("labels.downloadsQbittorrent.addressMissing"))
    if report["problems"]:
        return report
    try:
        user = body.get("qbittorrent_username")
        values = download_profiles.lookup(service, "qbittorrent", report["address"], str(user).strip() if user is not None else None)
        username = str(user if user is not None else values.get("username", "")).strip()
        password = str(body.get("qbittorrent_password") or values.get("password", ""))
        checked = check(report["address"], username, password)
        report.update({key: checked.get(key, report.get(key, "")) for key in
                       ("ok", "version", "webapi_version")})
        report["save_path"] = report["save_path"] or checked.get("save_path", "")
        for problem in checked.get("problems", ()):
            add_problem(report, problem)
    except DownloadError as error:
        add_problem(report, Problem.of(error))
    return report


def _check_inputs(service: DownloadService, body) -> tuple[dict, str, str]:
    body = body if isinstance(body, dict) else {}
    address = clean_address(body["clouddrive_address"] if "clouddrive_address" in body
                            else service.config.clouddrive_address)
    token = str(body.get("token") or "").strip()
    if address and not token:
        previous = download_profiles.lookup(service, "clouddrive2", address)
        if previous:
            from .downloads_clouddrive import public_info
            info = public_info(address) if previous.get("username") or download_profiles.origin(address) != (
                download_profiles.origin(service.config.clouddrive_address)) else None
            owner = str(info.UserName) if info else ""
            token = download_profiles.cloud_profile(service, address, owner).get("token", "")
    return body, address, token


def _hints(service: DownloadService, body: dict):
    """使用推送发现的前缀表生成目录建议，与下载完成后的路径转换使用相同配置。

    PikPak 算在用：本机存着 PikPak 登录令牌，或页面说用户已在账号框里填了账号。
    """
    from .downloads_clouddrive import Hints
    landing = service.landing
    push = getattr(landing, "push_discovery", None)
    prefixes = tuple(getattr(getattr(push, "config", None), "prefixes", ()) or ())
    pikpak_root = str(body["pikpak_root"] if "pikpak_root" in body else service.config.pikpak_root)
    try:
        logged_in = "refresh_token" in service.credentials.describe(PIKPAK_CREDENTIAL)["fields"]
    except CredentialError:
        logged_in = False
    return Hints(prefixes=prefixes, declared_roots=dict(landing.declared_roots or {}),
                 pikpak_root=pikpak_root.strip(),
                 target_enabled=bool(landing.declared_roots.get("115")),
                 pikpak_account=bool(landing.declared_roots.get("pikpak")) and (
                     body.get("pikpak_account") is True or logged_in))


def check_clouddrive(service: DownloadService, body: dict) -> dict:
    """「检查」按页面上此刻填的值查，没带的字段取已保存的；空对象就是按已保存的配置查。
    只读，不提交、不取消、不建目录。

    地址是空串时探测本机端口；目标目录或 PikPak 根是空串时按推送发现推建议值。
    报告里的 `address` 与 `suggested_*` 由页面填回表单，不在这里保存。
    """
    from .downloads_clouddrive import answers, check, empty_report
    body, address, token = _check_inputs(service, body)
    if body.get("read_public") is True and address and not token:
        code = "labels.downloadsClouddrive.publicNeedsToken" if answers(address) else "labels.downloadsClouddrive.publicUnavailable"
        return empty_report(address, [Problem(code)])
    raw_target = str(body.get("target") if "target" in body
                     else service.config.targets.get("115", "")).strip()
    target = normalise_target(raw_target) if raw_target else ""
    try:
        return check(address, token, target, hints=_hints(service, body))
    except DownloadError as error:
        return empty_report(address, [Problem.of(error)])


def create_clouddrive_folder(service: DownloadService, body: dict) -> dict:
    """「新建这个目录」：用户点了才在 CloudDrive2 里建，建好后回对这个目录的检查报告。"""
    from .downloads_clouddrive import create_folder
    body, address, token = _check_inputs(service, body)
    path = normalise_target(str(body.get("path") or ""))
    try:
        return create_folder(address, token, path, hints=_hints(service, body))
    except DownloadError as error:
        raise UserValueError(error.code, error.params) from None


def pikpak_login(service: DownloadService, body: dict, declared_roots, *, transport=None) -> dict:
    """登录成功回设置块；要人机验证时回验证页地址，`ok` 为假。"""
    from .downloads_pikpak import CaptchaRequired, login
    body = body if isinstance(body, dict) else {}
    credentials = service.credentials
    try:
        login(lambda: _values(credentials, PIKPAK_CREDENTIAL), str(body.get("username") or ""),
              str(body.get("password") or ""), remember=bool(body.get("remember")),
              persist=lambda values: credentials.save(PIKPAK_CREDENTIAL, values),
              transport=transport)
    except CaptchaRequired as error:
        return {"ok": False, "captcha_url": error.url, **message_fields(error.code, error.params),
                "settings": settings_payload(service, declared_roots)}
    except DownloadError as error:
        raise UserValueError(error.code, error.params) from None
    service.wake()
    return {"ok": True, "settings": settings_payload(service, declared_roots)}


def pikpak_logout(service: DownloadService, declared_roots) -> dict:
    service.credentials.clear(PIKPAK_CREDENTIAL)
    return settings_payload(service, declared_roots)


def _browser_login(service: DownloadService):
    return getattr(service, "pikpak_browser", None)


def pikpak_browser_start(service: DownloadService, declared_roots) -> dict:
    """拉起登录窗口，立刻回设置块；页面看 `pikpak_browser.state` 轮询，不在这里等。"""
    if not service.available:
        raise UserValueError("api.downloads.writableDeviceOnly")
    login = _browser_login(service)
    if login is None:
        raise UserValueError("api.downloads.browserLoginDisabled")
    login.start()
    return settings_payload(service, declared_roots)


def pikpak_browser_cancel(service: DownloadService, declared_roots) -> dict:
    login = _browser_login(service)
    if login is not None:
        login.cancel()
    return settings_payload(service, declared_roots)
