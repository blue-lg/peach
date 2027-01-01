"""给未命名的配置端点生成可辨认的显示名称。"""
from urllib.parse import urlsplit


def endpoint_label(address: str, names) -> str:
    target = urlsplit(address)
    used = {name.casefold() for name in names if isinstance(name, str)}
    for candidate in (target.netloc, target.netloc + target.path.rstrip("/")):
        label = candidate[:80]
        if label.casefold() not in used:
            return label
    index = 2
    while label.casefold() in used:
        suffix = f" ({index})"
        label = candidate[:80 - len(suffix)] + suffix
        index += 1
    return label
