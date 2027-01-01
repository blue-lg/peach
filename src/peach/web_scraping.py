"""采集设置与有界来源连接检查；凭据只写本机。"""
import hashlib
import time
import httpx

from PIL import Image

from .scraping_access import SOURCES, SourcePaused, describe, save
from .source_browser_login import cancel_source_browser_login

from . import browser_transport, interface_text
from .coded_text import coded
from .source_checks import check_javdb_session, check_source
from .user_messages import UserValueError, failure_fields


def w_scraping_cover(contract, body):
    """仅处理用户指定且馆藏命中的番号；完整解码后才允许升级封面。"""
    from .catalog_rules import is_korean_mib_code
    from .jav_cover_fetch import MIB_NOT_JAV_CODE
    from .metadata import validate_provider_code
    code = validate_provider_code(str(body.get("code", "")))
    if is_korean_mib_code(code):
        raise UserValueError(MIB_NOT_JAV_CODE)
    with contract.database.read_connection() as connection:
        if not connection.execute("SELECT 1 FROM asset WHERE code=? LIMIT 1", (code,)).fetchone():
            raise UserValueError("api.scraping.codeNotInCollection")
    return contract.scraping_cover_job.start_result(lambda: _fetch_cover(contract, code), recovery={'code': code})


def _said(code: str, **params) -> dict:
    return {"code": code, "params": params}


def _rendered(parts: list[dict]) -> str:
    """一串段落按 zh-CN 拼成的原句，给还不认段落的读者。"""
    return "".join(interface_text.text(f"server:{part['code']}", part["params"]) for part in parts)


def _unavailable_reason(exc, network_failed: bool, statuses: set[int]) -> tuple[str, list[dict]]:
    """一次封面比较没取到图时，页面上那一格的原因键与说法（段落）：先看线路，再看来源回了什么。"""
    from .jav_cover_fetch import (CoverConnectError, HOSTS_UNREACHABLE_CODE, NO_CANDIDATES_CODE,
                                 NO_USABLE_OFFICIAL_CODES, OFFICIAL_PLACEHOLDER_ONLY_CODE)
    # 按异常的 code 认是哪一句（`jav_cover_fetch` 抛出时带的 code），不比对原文。
    code = getattr(exc, "code", None)
    if isinstance(exc, CoverConnectError):
        return "network", [_said(HOSTS_UNREACHABLE_CODE), _said("labels.webScraping.compareIncompleteMobileHint")]
    if network_failed:
        return "network", [_said("errors.webScraping.sourceConnectionFailed")]
    if statuses & {401, 403}:
        codes = "/".join(str(s) for s in sorted(statuses & {401, 403}))
        return "access_denied", [_said("errors.webScraping.sourceAccessDenied", status=codes)]
    if any(s >= 500 for s in statuses):
        return "source_error", [_said("errors.webScraping.sourceServerError")]
    if code == NO_CANDIDATES_CODE:
        return "no_candidate", [_said("errors.webScraping.noCoverCandidates")]
    return {
        OFFICIAL_PLACEHOLDER_ONLY_CODE: ("placeholder_only", [_said(OFFICIAL_PLACEHOLDER_ONLY_CODE),
                                                              _said("labels.webScraping.period")]),
        **dict.fromkeys(NO_USABLE_OFFICIAL_CODES, ("unusable_candidate", [_said("errors.webScraping.unusableCandidate")])),
    }.get(code, ("download_failed", [_said("errors.webScraping.downloadFailed")]))


#: 候选封面没过检查的几种情形，各带张数。
DIAGNOSTIC_LABELS = {
    "placeholder": "labels.webScraping.diagnosticPlaceholder", "probe_failed": "labels.webScraping.diagnosticProbeFailed",
    "invalid_image": "labels.webScraping.diagnosticInvalidImage", "too_small": "labels.webScraping.diagnosticTooSmall",
    "download_failed": "labels.webScraping.diagnosticDownloadFailed",
    "dimension_mismatch": "labels.webScraping.diagnosticDimensionMismatch",
}


def _error(code: str, **params) -> dict:
    """封面任务失败那一句：`error` 是 zh-CN 原文，`error_code` 与 `error_params` 给界面取译文。"""
    return {"error": interface_text.text(f"server:{code}", params), "error_code": code, "error_params": params}


def _result(code: str, **params) -> dict:
    """封面任务成功那一句：`result` 是 zh-CN 原文，`result_code` 与 `result_params` 给界面取译文。"""
    return {"result": interface_text.text(f"server:{code}", params), "result_code": code, "result_params": params}


def _comparison_error(code, exc, receipt):
    states = receipt.get('sources', {}).values()
    statuses = {state['http_status'] for state in states if isinstance(state.get('http_status'), int)}
    network_failed = any(state.get('kind') == 'network' or 'Connect' in state.get('reason', '')
                         for state in states)
    diagnostics = receipt.get('diagnostics', {})
    reason, parts = _unavailable_reason(exc, network_failed, statuses)
    details = []
    for key, label in DIAGNOSTIC_LABELS.items():
        if diagnostics.get(key):
            details += [*([_said("labels.webScraping.diagnosticSeparator")] if details else []),
                        _said(label, count=diagnostics[key])]
    if details:
        head = [_said("errors.webScraping.candidateChecksFailed")] if reason == "unusable_candidate" else parts
        parts = [*head, *details, _said("labels.webScraping.keptAfterDetails")]
    else:
        parts = [*parts, _said("labels.webScraping.kept")]
    # 一句由几段拼成：`error_parts` 每段一个 code，界面逐段取译文；`error` 是拼好的 zh-CN 原文。
    return {"ok": False, "code": code, "reason": reason, "error": _rendered(parts), "error_parts": parts}


def _fetch_cover(contract, code):
    from . import cover_review, jav_poster_crop
    from .cover_artwork import is_user_cover
    from .cover_source_sweep import background_provider, review_file
    from .jav_cover_fetch import Unavailable, fc2_cover_candidates, logged_rows, logged_success_evidence
    from .library_processing import SourceBudget
    target = contract.cover_root / (code + ".jpg")
    if is_user_cover(target) or jav_poster_crop.is_manual(jav_poster_crop.read_sidecar(target)):
        return {"ok": True, "code": code, "reason": "kept_existing", **_result("labels.webScraping.keptUserCover")}
    provider = background_provider(contract.follow_secrets_root, public_cache=contract.candidate_root / 'jav-public',
                                   budget=SourceBudget(requests=80, bytes=32 * 1024 * 1024, seconds=180))
    raw = provider.transport.inner
    try:
        fc2 = fc2_cover_candidates(contract.candidate_root / "fc2-candidate-log.csv").get(code)
        previous = logged_success_evidence(logged_rows(contract.candidate_root / "cover-fetch-log.csv"), code)
        prior = cover_review.review_status(target)
        checked = max((site.get("checked_at", 0) for site in prior.get("sources", {}).values()), default=0)
        refresh = bool(prior.get("complete") and checked and time.time() - checked >= 86400)
        changed, receipt = review_file(provider, target, previous=previous, fc2=fc2,
                                       metadata_root=contract.follow_sources_root / "metadata" / "javinizer-go",
                                       deadline=time.monotonic() + 180, refresh=refresh)
        with Image.open(target) as image:
            width, height = image.size
        result = {"ok": True, "code": code, "width": width, "height": height,
                  "requests": raw.requests, "bytes": raw.bytes, "complete": bool(receipt.get("complete"))}
        if changed:
            return {**result, **_result("labels.webScraping.coverSaved")}
        if prior.get("complete") and result["complete"] and checked and not refresh and not raw.requests:
            return {**result, "raw_sha256": hashlib.sha256(target.read_bytes()).hexdigest(),
                    **_result("labels.webScraping.reusedCover", width=width, height=height)}
        if best := receipt.get("best_size"):
            return {**result, "reason": "kept_existing", **_result(
                "labels.webScraping.keptLocalNoBetter" if result["complete"] else "labels.webScraping.keptLocalPartial",
                localWidth=width, localHeight=height, width=best[0], height=best[1])}
        key = "labels.webScraping.kept" if result["complete"] else "errors.javCoverFetch.catalogUnfinished"
        return {**result, "reason": "kept_existing", **_result(key)}
    except Unavailable as exc:
        receipt = cover_review.review_status(target)
        return _comparison_error(code, exc, receipt)
    except SourcePaused as exc:
        return {"ok": False, "code": code, "reason": "paused", **failure_fields(exc)}
    except httpx.TransportError:
        return {"ok": False, "code": code, "reason": "network",
                **_error("api.scraping.sourceConnectionFailed")}
    except OSError:
        return {"ok": False, "code": code, "reason": "local_file",
                **_error("api.scraping.localCoverFailed")}
    except Exception as exc:
        return {"ok": False, "code": code, "reason": "processing_error",
                **_error("api.scraping.coverProcessingFailed", errorType=type(exc).__name__),
                "error_type": type(exc).__name__}
    finally:
        provider.close()


def q_scraping(contract, _args):
    from .scraping_access import browser_mode
    return {"sources": [describe(contract.follow_secrets_root, source) for source in SOURCES
                        if source != "instagram"],
            "browser_mode": browser_mode(contract.follow_secrets_root),
            "browser_available": browser_transport.interactive_browser() is not None,
            "instagram_status": interface_text.text(f"server:{INSTAGRAM_STATUS_CODE}"),
            "instagram_status_code": INSTAGRAM_STATUS_CODE}


#: Instagram 那一格的状态说明。
INSTAGRAM_STATUS_CODE = "labels.webScraping.instagramPending"


def w_scraping_settings(contract, body):
    """一个来源的连接方式与 Cookie；只带 `browser_mode` 时改后台采集浏览器的模式（窗口／无窗口）。"""
    if "browser_mode" in body and "source" not in body:
        from .scraping_access import save_browser_mode
        if browser_transport.interactive_browser() is None:
            raise UserValueError("errors.scrapingAccess.browserUnavailable")
        return {"ok": True, "browser_mode": save_browser_mode(contract.follow_secrets_root,
                                                              str(body.get("browser_mode") or ""))}
    source = str(body.get("source", ""))
    if body.get("revoke") or body.get("cookie") or body.get("cookies_text"):
        cancel_source_browser_login(contract, source)
    return {"ok": True, "saved": save(contract.follow_secrets_root, source, body)}


def w_scraping_check(contract, body):
    source = str(body.get("source", ""))
    if source == "javdb" and body.get("verify_session") is True:
        return check_javdb_session(contract.follow_secrets_root)
    return check_source(contract.follow_secrets_root, source, lookup=body.get("lookup") is True)


def _failed_source_targets(previous: dict) -> dict[str, set[str]]:
    return {
        row["source"]: failed for row in previous.get("results", []) if (failed := {
            check["target"] for check in row["results"]
            if check.get("outcome") == "network"
            or check.get("outcome") == "http" and check.get("reason") != "rate_limited"
        })
    }


def w_scraping_check_all(contract, body):
    """全部来源跑一趟 `peach check-sources` 的同一检查。冷却中的来源在传输层直接判冷却，
    不发请求；不登记续跑：服务重启后不该自己再打一轮来源。"""
    from .source_preflight import check_sources, default_sources
    job = contract.source_check_job
    previous = job.snapshot() or {}
    keep = {}
    targets = None
    if body.get("retry_failed") is True:
        if previous.get("status") not in {"complete", "failed", "cancelled", "interrupted"}:
            return previous
        keep = {row["source"]: row for row in previous.get("results", [])}
        targets = _failed_source_targets(previous)
        if not targets:
            return previous
    sources = [key for key in default_sources() if targets is None or key in targets]

    def work(job_id):
        def done(row):
            with job.editing(job_id) as state:
                if state is not None:
                    old = keep.get(row["source"])
                    if old:
                        changed = {check["target"]: check for check in row["results"]}
                        row["results"] = [changed.get(check["target"], check) for check in old["results"]]
                    keep[row["source"]] = row
                    state["results"] = [keep[key] for key in default_sources() if key in keep]
                    state["checked"] += 1
                    state["current"] = {"label": row["label"]}
        options = {"targets": targets} if targets is not None else {}
        result = check_sources(contract.follow_secrets_root, sources, on_result=done, **options)
        results = [keep[key] for key in default_sources() if key in keep]
        checks = [check for row in results for check in row["results"]]
        failed = sum(check["outcome"] not in ("ok", "skipped") for check in checks)
        ok = all(check["ok"] or check.get("reason") in {"needs_code", "not_configured"} for check in checks)
        job.update(job_id, status="complete", ok=ok, results=results, failed=failed,
                   elapsed_s=result["elapsed_s"], completed_at=time.time())
    return job.start(work, initial={"checked": 0, "total": len(sources), "results": list(keep.values())}, restart=True)


def q_scraping_amane_bridge(contract, args):
    """amane 桥那张卡：钉的 sha、锁里的版本、venv 建没建、开了哪几站，外加重建任务的快照。"""
    from . import metadata_amane
    return {**metadata_amane.describe(contract.tools_root),
            "job": contract.amane_bridge_job.snapshot() or {"status": "idle"}}


def w_scraping_amane_check(contract, body):
    """只读 GitHub API 问上游最新 release。取不到就是「未取得」；升不升级由人读 diff 决定。"""
    from . import metadata_amane, peach_proxy
    latest = metadata_amane.latest_upstream_tag(peach_proxy.client_options(contract.follow_secrets_root))
    return {"ok": True, **coded("latest", latest), "checked_at": time.time()}


def w_scraping_amane_rebuild(contract, body):
    """按锁重建桥的 venv。首次要下载约 98 MB，放后台跑，页面轮询 `q_scraping_amane_bridge` 那条读接口。"""
    from . import metadata_amane
    return contract.amane_bridge_job.start_result(lambda: metadata_amane.rebuild(contract.tools_root), recovery={})
