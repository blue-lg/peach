"""macOS 独立包经 Sparkle 2 在应用内更新（ADR-0130）。

Sparkle 检查签名清单、展示更新并安装。用户开启自动下载时，Peach 提前缓存签名包。
用户确认后先核对账本迁移和任务保存，再让 Sparkle 开始安装。

`PUBLIC_ED_KEY` 为 None 时整套不启用：构建不写 `SUPublicEDKey`，菜单栏沿用版本检查加
DMG 下载。ad-hoc 签名下这把公钥无法轮换（ADR-0130），设置或更换都要先改 ADR。
"""
from __future__ import annotations

from contextlib import ExitStack
from functools import cache
import logging
import plistlib
import sqlite3
import sys
from pathlib import Path
from threading import Thread
from typing import Callable
from enum import IntEnum

from . import distribution, interface_text


def _text(key: str, **params) -> str:
    """macOS 菜单栏的通知，跟本机语言（`tray.sparkle.<名字>` 与托盘共用的标题）。"""
    return interface_text.text(f"server:{key}", params, interface_text.local_language())

LOGGER = logging.getLogger(__name__)

FEED_URL = "https://downloads.peach.video/sparkle/macos-{architecture}.xml"
#: EdDSA 公钥（base64，32 字节），2026-11-02 生成；私钥在 GitHub `release` 环境的 secret 与维护者的离线备份里。
PUBLIC_ED_KEY: str | None = "iSagMtxBRMOuBVruHAWuSkhh/zwz+k5GC0p497nbMsM="
#: appcast 条目里新版本最高迁移号的元素名；Sparkle 以限定名为键放进 `propertiesDictionary`。
MIGRATION_HEAD = "peach:migrationHead"
MIGRATION_NAMESPACE = "https://peach.video/xml-namespaces/sparkle"


def info_plist_keys(architecture: str) -> dict:
    """构建写进 `Info.plist` 的 Sparkle 键；没有公钥时一个都不写。"""
    if PUBLIC_ED_KEY is None:
        return {}
    return {
        "SUFeedURL": FEED_URL.format(architecture=architecture),
        "SUPublicEDKey": PUBLIC_ED_KEY,
        "SUVerifyUpdateBeforeExtraction": True,
        "SURequireSignedFeed": True,
        # 显式写值，Sparkle 不再在第二次启动时弹窗询问；实际开关由设置页的自动更新映射。
        "SUEnableAutomaticChecks": True,
        # Peach 自行预取，Sparkle 仅在用户确认后接手。
        "SUAllowsAutomaticUpdates": False,
    }


def framework_path() -> Path:
    return Path(getattr(sys, "_MEIPASS", "")) / "Sparkle.framework"


def available() -> bool:
    """独立包带着框架、`Info.plist` 也写了公钥时才启用。"""
    if sys.platform != "darwin" or not distribution.standalone():
        return False
    info = Path(sys.executable).resolve().parents[1] / "Info.plist"
    try:
        keys = plistlib.loads(info.read_bytes())
    except (OSError, plistlib.InvalidFileException):
        return False
    return bool(keys.get("SUPublicEDKey")) and (framework_path() / "Versions/B/Sparkle").is_file()


def migration_head(directory: Path) -> int:
    from .migrations import discover
    return max(int(migration.version) for migration in discover(directory))


def install_blocker(heads: list[str | None], config) -> str | None:
    """读取端不装需要迁移账本的版本；返回原因，可以装时返回 None。

    `heads` 是 appcast 各条目的 `peach:migrationHead`；取最大值，宁可多拦一次也不让读取端
    装上一个启动就要迁移的版本。
    """
    from .runtime_prepare import configured_ledger_writer
    database = config.directory("database") / "ledger.db"
    if not database.is_file():
        return None
    writer, reason = configured_ledger_writer(config, language=interface_text.local_language())
    if writer:
        return None
    numbers = [int(head) for head in heads if isinstance(head, str) and head.isdigit()]
    if not numbers:
        return _text("tray.sparkle.noMigrationHead", reason=reason)
    from .migrations import applied, readonly_uri
    connection = sqlite3.connect(readonly_uri(database.resolve()), uri=True)
    try:
        done = [int(version) for version in applied(connection)]
    finally:
        connection.close()
    if max(numbers) > max(done, default=0):
        return _text("tray.sparkle.needsMigration", reason=reason)
    return None


def reserve_install(database: Path) -> ExitStack:
    """Hold admission until Sparkle finishes or cancels this installation."""
    from . import update_tasks
    with ExitStack() as reservation:
        if database.is_file():
            token = update_tasks.reserve(database)
            reservation.callback(update_tasks.release, database, token)
            if not update_tasks.wait_quiescent(database):
                raise TimeoutError(_text("tray.sparkle.tasksBusy"))
        return reservation.pop_all()


def scheduled_settings(preferences: dict) -> tuple[bool, float]:
    """设置页的自动更新偏好换成 Sparkle 的定时检查开关与间隔（秒）。"""
    return preferences.get("mode") != "off", float(preferences.get("interval_hours", 24)) * 3600


class Updater:
    """菜单栏持有的 Sparkle 更新器。委托必须由这里强引用：Sparkle 只弱引用委托。"""

    def __init__(self, updater, delegate):
        self.updater = updater
        self.delegate = delegate

    def check(self) -> None:
        self.updater.checkForUpdates()

    def apply(self, preferences: dict) -> None:
        enabled, interval = scheduled_settings(preferences)
        updater = self.updater
        if bool(updater.automaticallyChecksForUpdates()) != enabled:
            updater.setAutomaticallyChecksForUpdates_(enabled)
        if updater.updateCheckInterval() != interval:
            updater.setUpdateCheckInterval_(interval)

    def follow(self, state_dir: Path) -> None:
        """从任意线程读设置页的自动更新偏好，回主线程交给 Sparkle；失败只记日志，不打断调用方的轮询。"""
        try:
            from Foundation import NSOperationQueue
            from .automatic_updates import AutomaticUpdates
            preferences = AutomaticUpdates(state_dir, available=True).read()
        except Exception:
            LOGGER.exception("Failed to read the automatic update preference")
            return

        def apply() -> None:
            # 主线程回调里的 Python 异常会变成 ObjC 异常，在这里收住。
            try:
                self.apply(preferences)
            except Exception:
                LOGGER.exception("Failed to sync the automatic update preference to Sparkle")

        NSOperationQueue.mainQueue().addOperationWithBlock_(apply)


def start(*, config: Callable[[], object], stop_services: Callable[[], None],
          notify: Callable[[str, str], None]) -> Updater | None:
    """在主线程创建更新器；不可用或初始化失败时返回 None，菜单栏沿用版本检查。"""
    if not available():
        return None
    try:
        import objc
        objc.loadBundle("Sparkle", {}, bundle_path=str(framework_path()))
        delegate = _delegate_class()(config, stop_services, notify)
        from Foundation import NSBundle
        bundle = NSBundle.mainBundle()
        driver = _user_driver_class().alloc().initWithHostBundle_delegate_(bundle, delegate)
        driver.coordinator = delegate
        updater = objc.lookUpClass("SPUUpdater").alloc().initWithHostBundle_applicationBundle_userDriver_delegate_(
            bundle, bundle, driver, delegate)
        objc.registerMetaDataForSelector(b"SPUUpdater", b"startUpdater:", {
            "arguments": {2: {"type_modifier": b"o"}}})
        ok, error = updater.startUpdater_(None)
        if not ok:
            raise RuntimeError(str(error))
        return Updater(updater, delegate)
    except Exception:
        LOGGER.exception("Sparkle updater failed to initialize; the menu bar falls back to version checks")
        return None


@cache
def _delegate_class():
    """返回委托的构造函数。委托只在 macOS 上定义，避免其他平台导入 AppKit。

    方法签名不依赖协议元数据：返回对象或无返回值的方法用 pyobjc 默认签名，返回 BOOL 的
    方法逐个声明。拒绝安装走 `bestValidUpdateInAppcast:forUpdater:` 返回空条目，不用带
    `NSError **` 出参的方法。
    """
    import objc
    from Foundation import NSObject

    class SparkleDelegate(NSObject):
        # 回调里的 Python 异常会变成 ObjC 异常打断 Sparkle，每个回调都在这里收住并记日志。
        def bestValidUpdateInAppcast_forUpdater_(self, appcast, _updater):
            try:
                items = appcast.items()
                if all(item.signingValidationStatus() == 1 for item in items):
                    self.full_items.update({str(item.versionString()): item for item in items})
                    heads = [item.propertiesDictionary().get(MIGRATION_HEAD) for item in items]
                    reason = install_blocker(heads, self._config())
                else:
                    reason = _text("tray.sparkle.untrustedFeed")
            except Exception as exc:
                LOGGER.exception("Ledger migration check for the update failed")
                reason = _text("tray.sparkle.checkFailed", error=exc)
            if reason is None:
                return None
            # 空条目让 Sparkle 按「没有可用更新」收尾，原因另用通知说明。
            self._notify(reason, _text("tray.title.versions"))
            return objc.lookUpClass("SUAppcastItem").emptyAppcastItem()

        @objc.typedSelector(b"v@:@@@")
        def updater_willDownloadUpdate_withRequest_(self, _updater, item, request):
            from Foundation import NSURL
            url = str(item.fileURL().absoluteString())
            if url == self.remote_url:
                request.setURL_(NSURL.URLWithString_(self.local_url))
            elif url == self.failed_delta:
                # The local 404 triggers Sparkle’s normal full-archive fallback.
                request.setURL_(NSURL.URLWithString_(self.local_url + "/unavailable"))

        @objc.typedSelector(b"v@:@@")
        def updater_willInstallUpdate_(self, _updater, _item):
            if self.approved:
                try:
                    self._stop()
                    if self.cached is not None:
                        self.cached.unlink(missing_ok=True)
                except Exception:
                    LOGGER.exception("Failed to stop services before relaunching")

        @objc.typedSelector(b"v@:@q@")
        def updater_didFinishUpdateCycleForUpdateCheck_error_(self, _updater, _check, _error):
            self.approved = False
            self.cycle = object()
            self.local_url = self.remote_url = self.failed_delta = self.cached = None
            self.full_items.clear()
            self.resources.close()

        @objc.typedSelector(b"Z@:")
        def supportsGentleScheduledUpdateReminders(self):
            return True

        @objc.typedSelector(b"v@:Z@@")
        def standardUserDriverWillHandleShowingUpdate_forUpdate_state_(self, handle, item, state):
            # 附件应用没有窗口可前置；定时检查到的更新用系统通知提醒一次。
            if not state.userInitiated():
                self._notify(_text("tray.sparkle.available", version=item.displayVersionString()),
                             _text("tray.title.versions"))

    def create(config, stop_services, notify):
        delegate = SparkleDelegate.alloc().init()
        delegate._config, delegate._stop, delegate._notify = config, stop_services, notify
        delegate.resources = ExitStack()
        delegate.approved = False
        delegate.cycle = object()
        delegate.full_items = {}
        delegate.local_url = delegate.remote_url = delegate.failed_delta = delegate.cached = None
        return delegate

    return create


class Choice(IntEnum):
    SKIP = 0
    INSTALL = 1
    LATER = 2


class UpdatePrompt:
    """Hold Sparkle's reply until the download and the user's choice are ready."""

    def __init__(self, coordinator, item, state, show, reply, cache_dir, dispatch):
        self.owner = coordinator
        self.cycle = coordinator.cycle
        self.item = item
        self.state = state
        self.show = show
        self.reply = reply
        self.cache_dir = cache_dir
        self.dispatch = dispatch
        self.cached = None
        self.remote_url = None
        self.failed_delta = None

    def mode(self):
        from .automatic_updates import AutomaticUpdates
        return AutomaticUpdates(self.owner._config().directory("state"), available=True).read()["mode"]

    def start(self):
        from .sparkle_download import Archive
        try:
            if self.item.signingValidationStatus() != 1:
                raise ValueError(_text("tray.sparkle.untrustedFeed"))
            if not self.item.isInformationOnlyUpdate() and not self.item.isMajorUpgrade():
                archive = Archive.from_item(self.item)
                if archive.path(self.cache_dir).is_file() or self.mode() == "download":
                    regular = self.owner.full_items.get(str(self.item.versionString()))
                    fallback = Archive.from_item(regular) if self.item.isDeltaUpdate() and regular is not None else None
                    self.background(lambda: self.fetch(archive, fallback), self.downloaded)
                    return
            self.present()
        except Exception as exc:
            self.failed(exc)

    def background(self, work, done):
        def run():
            try:
                value = work()
            except Exception as exc:
                error = exc
                self.dispatch(lambda: self.failed(error))
            else:
                self.dispatch(lambda: done(value))
        Thread(target=run, name="PeachUpdatePreparation", daemon=True).start()

    def fetch(self, archive, fallback):
        try:
            return archive.fetch(self.cache_dir, PUBLIC_ED_KEY), archive.url, None
        except Exception:
            if fallback is None:
                raise
            LOGGER.warning("Could not cache the delta, fetching the full update", exc_info=True)
            return fallback.fetch(self.cache_dir, PUBLIC_ED_KEY), fallback.url, archive.url

    def downloaded(self, result):
        if self.owner.cycle is self.cycle:
            self.cached, self.remote_url, self.failed_delta = result
            if not self.state.userInitiated() and self.mode() == "off":
                self.reply(Choice.LATER)
            else:
                self.present()

    def present(self):
        self.show(self.item, self.state, self.cached is not None, self.choose)

    def failed(self, error):
        if self.owner.cycle is self.cycle:
            LOGGER.warning("Peach update deferred: %r", error)
            self.owner._notify(str(error) or _text("tray.sparkle.downloadFailed"), _text("tray.title.versions"))
            self.reply(Choice.LATER)

    def choose(self, choice):
        if self.owner.cycle is not self.cycle:
            return
        if choice == Choice.INSTALL:
            self.background(self.prepare, self.install)
        else:
            if choice == Choice.SKIP and self.cached is not None:
                try:
                    self.cached.unlink(missing_ok=True)
                except OSError:
                    LOGGER.exception("Could not remove skipped archive")
            self.reply(choice)

    def prepare(self):
        current = self.owner._config()
        reason = install_blocker([self.item.propertiesDictionary().get(MIGRATION_HEAD)], current)
        if reason:
            raise ValueError(reason)
        return reserve_install(current.directory("database") / "ledger.db")

    def install(self, reservation):
        from .sparkle_download import serve_archive
        if self.owner.cycle is not self.cycle:
            reservation.close()
            return
        try:
            if self.cached is not None:
                self.owner.local_url = reservation.enter_context(serve_archive(self.cached))
                self.owner.remote_url = self.remote_url
                self.owner.failed_delta = self.failed_delta
                self.owner.cached = self.cached
            self.owner.resources.enter_context(reservation)
            self.owner.approved = True
            self.reply(Choice.INSTALL)
        except Exception as exc:
            reservation.close()
            self.owner.approved = False
            self.failed(exc)


@cache
def _user_driver_class():
    import objc
    from Foundation import NSObject, NSOperationQueue

    # Sparkle has no PyObjC metadata for its NSInteger reply blocks.
    block = {"retval": {"type": b"v"}, "arguments": {0: {"type": b"^v"}, 1: {"type": b"q"}}}
    standard = objc.lookUpClass("SPUStandardUserDriver")
    for selector, index in ((b"showUpdateFoundWithAppcastItem:state:reply:", 4),
                            (b"showReadyToInstallAndRelaunch:", 2)):
        objc.registerMetaDataForSelector(b"SPUStandardUserDriver", selector,
                                         {"arguments": {index: {"callable": block}}})

    class PeachDownloadedUpdateState(NSObject):
        # The standard alert reads these two public SPUUserUpdateState properties.
        @objc.typedSelector(b"q@:")
        def stage(self):
            return 1  # SPUUserUpdateStageDownloaded

        @objc.typedSelector(b"Z@:")
        def userInitiated(self):
            return self.initiated

    class PeachSparkleUserDriver(standard):
        def showUpdateFoundWithAppcastItem_state_reply_(self, item, state, reply):
            native_show = objc.super(PeachSparkleUserDriver, self).showUpdateFoundWithAppcastItem_state_reply_

            def show(item, state, downloaded, choose):
                if downloaded:
                    display_state = PeachDownloadedUpdateState.alloc().init()
                    display_state.initiated = state.userInitiated()
                    state = display_state
                native_show(item, state, choose)

            cache_dir = Path.home() / "Library" / "Caches" / "Peach" / "updates"
            UpdatePrompt(self.coordinator, item, state, show, reply, cache_dir,
                         NSOperationQueue.mainQueue().addOperationWithBlock_).start()

        def showReadyToInstallAndRelaunch_(self, reply):
            # SPUUserUpdateChoiceSkip cancels an already prepared installation.
            reply(Choice.INSTALL if self.coordinator.approved else Choice.SKIP)

    return PeachSparkleUserDriver
