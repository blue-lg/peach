# ADR-0186：参考来源只登记不存原文，记录许可并支持作者退出

[English](../../adr/0186-reference-sources-keep-no-third-party-text.md) · **简体中文**

- 状态：已采纳
- 日期：2026-12-03
- 关系：起因是 [#980](https://github.com/peach-mitao/peach/issues/980)，跟踪于 [#986](https://github.com/peach-mitao/peach/issues/986)

## 背景

Peach 定期查看同类项目和设计资料的变化，借鉴思路并在第三方声明里写明来源。`docs/reference-sources.json` 登记来源，`scripts/check_reference_updates.py` 按节奏巡检，发版前检查 `scripts/release_review.py` 也会过一遍。

原来的做法是把每个来源的原文全文存进 `docs/reference-snapshots/`，巡检时拿线上内容和这份全文比对。2026-12-03 登记了 70 个来源、144 个文件，约 1.9 MB，其中 60 份是第三方原文的逐字副本。

#980 暴露了这套做法的问题：

- SakuraMedia 已改用 PolyForm Noncommercial 1.0.0，我们却在 AGPL 仓库里存了它 README 的全文，没有附许可条款。
- 登记时不记录许可，第三方声明把它的许可写错了；上游改许可，巡检也发现不了。
- 作者要求停止跟踪时，只能整条删除登记，以后可能又被重新登记。

逐条核对后，其余副本里还有 8 份没有开放许可（Vercel 官网页面、两个没有许可文件的仓库），1 份来自已无法访问的仓库，13 份 GPL-3.0 与 AGPL-3.0 原文没有附许可。

## 决策

**一、仓库不存第三方原文。** 登记只记 SHA-256、核对日期、Git revision、许可、用途说明和使用位置。逐字副本从仓库删除，`docs/reference-snapshots/` 只放我们自己写的取证笔记，登记用 `note` 字段指向笔记。迁移前的 Git 历史不改写。

**二、逐行对照用的原文缓存在本机。** 缓存位置是 Peach 数据目录下的 `state/reference-snapshots/<来源 id>`，不进 Git、不随任何制品分发。缓存内容与登记哈希一致时才当作旧文：巡检发现线上与登记一致就补写缓存，人工审完 `accept` 时写入新原文。没有缓存的机器照常巡检，有变化时只报哈希和链接。GitHub 来源的 revision 前移时，巡检给出新旧提交的对比链接。

**三、每条登记记录许可。** `license.id` 取 GitHub 识别出的 SPDX 标识；仓库没有许可文件写 SPDX 的 `NONE`，无法核实写 `NOASSERTION`。GitHub 来源还记录登记 revision 上许可文件的路径和 blob（没有许可文件记 `null`）。revision 前移时巡检查询新 revision 的许可文件，变了就报出来；`accept` 须用 `--license` 写明新许可才肯接受。同一个提交上的许可文件不会变，revision 没前移就不查。

**四、作者可以要求退出。** 登记改成只有 `id`、`name`、`url` 和 `opted_out`（日期与请求链接）的条目：巡检、发版检查和 `accept` 都跳过，校验也不许同一仓库再登记成跟踪来源。删除本机缓存，第三方声明注明不再跟踪。已经借鉴过的思路和署名照常保留。

## 被否决的方案

- **宽松许可的来源继续在仓库里存全文，附上许可。** MIT、Apache-2.0、BSD 等许可允许这样做，但这些全文只供维护者对照变化，用户用不到；46 个有 revision 的来源用对比链接就能看清改动；许可还可能在之后改变，SakuraMedia 9 月参考时是 GPL-3.0，10 月已改为 PolyForm Noncommercial。按许可分类决定存不存，正是这次出错的环节。
- **宽松许可存仓库、其余存本机的组合。** 两套存放规则都要维护，许可分类出错的风险也还在。
- **不存任何原文，只看哈希和链接。** BoardUI 注册表、Vercel 页面等没有 revision 的来源，变了也看不出改了什么。
- **改写 Git 历史，清掉旧副本。** 要强推公开历史，所有克隆与开放的 PR 都受影响，超出这次决定的范围。

## 后果

- 新机器或缓存缺失时，没有 revision 的来源有变化只能看哈希和链接，巡检通过一次后缓存会自动补齐。有 revision 的来源不受影响。
- 许可核对走匿名的 GitHub 接口，每小时限额 60 次；只在 revision 前移时调用，限额用完时这一项记为「未取得」，不影响其他来源。
- 许可标识沿用 GitHub 的识别结果，`GPL-3.0` 等不区分 only 与 or-later。只在 README 声明许可、仓库里没有许可文件的来源，在 `license.note` 写明依据。
- `open-claude-ui-license` 这条原本只为保存 LICENSE 原文，由许可字段取代后删除。immich、Bruno、Hoppscotch 三份 README 内容未变，补登了 revision。
- `peach-reference-evidence` 技能写明登记、退出与 `accept` 的做法；`tests/test_reference_updates.py` 核对登记合法、仓库里没有 `upstream/` 目录。
