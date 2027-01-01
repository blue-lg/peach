<!-- translated-from: docs/zh-CN/adr/0190-local-download-rpc-clients.md sha256:b22c2bbaa31e -->

# ADR-0190: Add Transmission and aria2 local download channels

**English** · [简体中文](../zh-CN/adr/0190-local-download-rpc-clients.md)

- Status: Accepted
- Date: 2026-12-05
- Extends [ADR-0174](0174-local-download-qbittorrent.md).

## Decision

Transmission RPC and aria2 JSON-RPC implement `OfflineProvider`. Both use the existing download queue, path mapping, completion detection, and library import. Downloaded files stay in place for seeding. Each client has a separate channel key, so switching the default destination preserves the client used by existing tasks.

Each additional client stores its endpoint, directory mapping and authentication in one local-only CredentialStore record. Saving one client preserves the other connections. Remembered connections restore settings for their endpoint and account. Reading settings again updates the form. Connection checks can read the version and default folder before a library is mapped. Enabling downloads requires that mapping. Existing qBittorrent configuration and credentials retain their storage locations.

## Implementation and verification

Reuse httpx for both protocols. Transmission identifies torrents by hash and uses a session header. aria2 uses a GID and follows magnet metadata jobs to their file transfers. The connection check reads the version and default directory. Isolated daemons and a temporary ledger exercise connection checks, duplicate submissions, cancellation, and file import.

[Transmission RPC documentation](https://github.com/transmission/transmission/blob/4.0.6/docs/rpc-spec.md) · [aria2 RPC documentation](https://aria2.github.io/manual/en/html/aria2c.html#rpc-interface)

