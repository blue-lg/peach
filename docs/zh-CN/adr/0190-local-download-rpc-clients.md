# ADR-0190：本地下载渠道支持 Transmission 和 aria2

[English](../../adr/0190-local-download-rpc-clients.md) · **简体中文**

- 状态：已采纳
- 日期：2026-12-05
- 扩展： [ADR-0174](0174-local-download-qbittorrent.md)。

## 决策

Transmission RPC 和 aria2 JSON-RPC 各自实现 `OfflineProvider`。两者与 qBittorrent 共用下载队列、保存目录到媒体库的映射、完成检测和入库后保留文件做种的策略。每个客户端使用独立的渠道键，切换默认渠道后，已有任务继续由原客户端跟踪。

每个新增客户端的地址、映射和认证作为一组存放在仅限本机的 CredentialStore 记录中。分别保存可避免更新一个客户端时覆盖另一套连接，也避免换地址后把原密钥发送给新地址。qBittorrent 沿用已有设置和凭据位置。已保存目标按服务来源和账号恢复连接，重新读取只更新表单。读取版本和默认保存目录无需先建立媒体库映射，启用下载时验证映射。

## 实现与验证

复用现有 httpx。Transmission 使用任务哈希和会话标头；aria2 用 GID 找任务，并从磁力元数据跟进实际文件任务。设置页的连接检查只取版本和默认目录。新渠道通过独立下载器与临时账本验证连接、重复提交、取消和实际文件入库。

[Transmission RPC 文档](https://github.com/transmission/transmission/blob/4.0.6/docs/rpc-spec.md) · [aria2 RPC 文档](https://aria2.github.io/manual/en/html/aria2c.html#rpc-interface)

