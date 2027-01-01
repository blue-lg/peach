"""本地 RPC 下载器各自保存连接、目录映射和认证；设置响应不回传密钥。"""
from . import download_profiles
from .downloads import DownloadError, clean_address, normalise_local_target
from .downloads_rpc import RPC_PROVIDERS
from .follow_secrets import CredentialError
from .user_messages import UserValueError


def read_client(credentials, key):
    try:
        record = credentials.load("download-" + key)
    except CredentialError:
        raise DownloadError("config", "errors.downloadRpc.credentials", {"client": RPC_PROVIDERS[key].label}) from None
    return dict(record.values) if record else {}


def public_client(values):
    return {**{field: values.get(field, "") for field in ("address", "username", "save_path", "media_root")},
            "password_set": bool(values.get("password"))}


def public_profile(service, key, body):
    address = clean_address(body.get("address"), key)
    user = str(body["username"]).strip() if "username" in body else None
    if key == "clouddrive2" and address:
        from .downloads_clouddrive import public_info
        info = public_info(address)
        return download_profiles.public(download_profiles.cloud_profile(service, address, str(info.UserName) if info else ""))
    return download_profiles.public(download_profiles.lookup(service, key, address, user))


def forget_password(service, key, body):
    with service._settings_lock:
        saved = download_profiles.current(service, key)
        address = clean_address(body.get("address"), key)
        username = str(body.get("username") or "").strip()
        selected = download_profiles.lookup(service, key, address, username)
        if not address or not selected:
            raise UserValueError("errors.downloadRpc.address", {"client": key})
        remembered = {**selected, "password": ""}
        download_profiles.remember(service.credentials, key, remembered)
        same_origin = download_profiles.origin(saved.get("address")) == download_profiles.origin(address)
        if same_origin and saved.get("username", "") == username:
            values = {"address": address, "username": username} if key == "qbittorrent" else remembered
            service.credentials.save("download-" + key, values)


def configure_rpc(service, roots, key, action, body):
    spec = RPC_PROVIDERS[key]
    address = clean_address(body.get("address"), spec.label)
    with service._settings_lock:
        saved = read_client(service.credentials, key)
        username = str(body.get("username") or "").strip() if key == "transmission" else ""
        profile = download_profiles.lookup(service, key, address, username)
        secret = profile.get("password", "")
        if body.get("clear_password") is True:
            secret = ""
        save_path = str(body.get("save_path") or "")
        config = {"address": address, "username": username,
                  "password": str(body.get("password") or secret),
                  "save_path": normalise_local_target(save_path) if save_path and action == "save" else save_path,
                  "media_root": str(body.get("media_root") or "")}
        if address and action == "save":
            known = {str(r).casefold(): str(r) for r in roots.get("local", ())}
            if config["media_root"].casefold() not in known:
                raise UserValueError("errors.downloads.notLocalRoot", {"root": config["media_root"], "known": list(known.values())})
            config["media_root"] = known[config["media_root"].casefold()]
        elif not address and (action == "check" or not saved.get("address")):
            raise UserValueError("errors.downloadRpc.address", {"client": spec.label})
        if action == "save":
            if address and not config["save_path"]:
                raise UserValueError("errors.downloadRpc.directory")
            download_profiles.remember(service.credentials, key, saved)
            if address:
                service.credentials.save("download-" + key, config)
                download_profiles.remember(service.credentials, key, config)
            else:
                service.credentials.clear("download-" + key)
    if action == "check":
        version, default_dir = spec(config).check()
        return {"ok": True, "version": version, "webapi_version": "", "save_path": config["save_path"] or default_dir,
                "media_root": config["media_root"], "problems": [], "problem_codes": []}
