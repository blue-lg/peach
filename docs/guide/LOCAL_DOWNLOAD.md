<!-- translated-from: docs/zh-CN/guide/LOCAL_DOWNLOAD.md sha256:65d2ed27601c -->

# Local download: send magnet links to a BitTorrent client

**English** · [简体中文](../zh-CN/guide/LOCAL_DOWNLOAD.md)

This document is for people who want to send magnet links found through resource search to their own BitTorrent client, and have finished downloads added to the library automatically. To send magnet links to 115 or PikPak for cloud download, see [CloudDrive setup and tuning](CLOUDDRIVE.md#cloud-download-send-magnet-links-to-the-cloud-drive-for-offline-download).

The BT client saves the files on its machine. Peach uses the directory mapping to register completed downloads in the library.

```text
Downloaded content path -> matching library directory -> video record in the Peach database
```

Peach and the downloader can run on the same machine or on different machines. Across machines, Peach reads the download directory through an SMB share or a WebDAV directory mapped to a local drive letter; see [Across machines](#across-machines-smb-or-webdav-drive-letter).

## Client settings

Select the BitTorrent client under Local download. You can configure several clients, then choose the default destination under Add JAV from browser. Each client has its own directory mapping and credentials.

Opening download settings refreshes standard local client configurations, including clients installed after Peach. Switching to a remembered service and account restores its saved settings. Read settings again refreshes the local client or requests the default download folder from the remote API. Enable Web UI or RPC in the client and enter the password or RPC secret if required. For a client installed on another machine, a portable installation with a custom profile, or a container with a separate configuration directory, enter the settings manually. Saving the form enables the download channel.

| Client | Example address | Authentication and connection |
| --- | --- | --- |
| qBittorrent | `http://127.0.0.1:8085` | Enable the Web UI. Enter credentials if the Web API requests them. |
| Transmission | `http://127.0.0.1:9091` | Enable remote access. Enter the credentials required by the daemon. Peach uses `/transmission/rpc`. |
| aria2 | `http://127.0.0.1:6800` | Enable RPC and BitTorrent. Enter the RPC secret when configured. Peach uses `/jsonrpc`. |

Enter the scheme, host and port. After selecting the matching library root, use Test connection to read the version and fill an empty save path from the client. Save to make the channel available. Files stay in place for seeding. Cancelling a task retains its files.

The examples below use qBittorrent to illustrate directory mapping and configuration.

## Prerequisites

- qBittorrent has the Web UI turned on, and Peach can reach its address and port (often `8085`).
- qBittorrent has write permission on the save directory.
- In qBittorrent's "Downloads" settings, turn on appending the `.!qB` extension to incomplete files, or keep incomplete files in a temporary directory outside the library. This keeps scans and the file watcher from registering half-finished files too early.
- Peach can read the same directory: directly on the same machine, through a container mount in Docker, or through an SMB share or WebDAV-mapped drive letter across machines.
- The save directory has already been added in "Settings → Library" as a local, SMB, or WebDAV-mapped drive letter library directory.

## Settings page

Go to "Settings → Downloads → Local download" and fill in:

| Field | Example | Description |
| --- | --- | --- |
| qBittorrent address | `http://192.0.2.10:8085` | Only the scheme, host, and port |
| qBittorrent username | `admin` | The qB Web UI sign-in account |
| qBittorrent password | | Written only to the credentials file on this computer; leave it empty to keep it unchanged |
| Downloader save path | `/vol1/media/Peach` or `E:\Media\Peach` | An absolute path on the qBittorrent machine |
| Matching library root | `R:\peach\...` | The matching directory in your Peach library; see [Across machines](#across-machines-smb-or-webdav-drive-letter) |

"Test connection" only signs in and reads the version and default save path; it doesn't submit a task. If the save path is empty, the check fills in qB's default directory. Only "Save settings" writes the local configuration file. After you save, qBittorrent appears under "Download to" in the resource search dialog.

When a task for the same magnet link (identified by infohash) already exists, Peach follows that task instead of submitting it again. The same goes for tasks that were already in qB, but Peach checks their save directory: if it's inside the "Downloader save path", Peach registers the file by its actual directory; if it's somewhere else, Peach asks you to delete the old task in qB first.

## Across machines: SMB or WebDAV drive letter

When Peach and qBittorrent aren't on the same machine, choose either option:

- Create an SMB share for the download directory and add it in "Settings → Library":

```text
Source: SMB share
Path: smb://192.0.2.10/media
Account: the share account on the fnOS or qB machine
```

- Or first mount the download directory as a local drive letter with WebDAV or a network drive, for example `Z:\Downloads\Peach`, then add that drive letter path as a "local directory". This option doesn't need SMB.

After you save, Peach assigns this library directory a fixed database path prefix, such as `R:\peach\...`. Select it as the "Matching library root", and enter qB's save directory as the "Downloader save path".

When a download finishes, Peach takes the part of the actual content path relative to the save directory, appends it to this prefix, and reads the actual file over SMB or the local WebDAV drive letter. Renaming a task's display name in the downloader doesn't affect this. Example:

```text
qB save directory      /vol1/media/Peach
qB finished task       /vol1/media/Peach/ABC-123/ABC-123.mp4
Peach database path    <library directory prefix>\ABC-123\ABC-123.mp4
```

SMB library directories and network-mapped drive letters aren't added to the local file watcher, so Peach registers finished downloads directly: the local downloader is checked at most once a minute, and registration usually starts within a minute of completion. A full scan still works as a fallback.

## Status and failures

| Status | Meaning |
| --- | --- |
| Submitted | Handed to qBittorrent |
| Downloading | qB is downloading |
| Download complete | The downloader reports it's complete |
| Imported | The file is registered in the Peach database |
| Failed / Canceled / Stalled | Handled the same way as other download tasks |

Failures are shown by cause, for example "Settings or sign-in problem", "The cloud drive refused this download", or "Network temporarily unavailable". Only network failures are retried automatically. A failed qB sign-in, a missing Web API, or insufficient permissions on the target directory all show the reason on the task card.

## Known limitations

- Only magnet links are accepted. Torrent file uploads, HTTP/FTP direct links, and ed2k aren't.
- Import and post-processing keep the qB file's original path and don't apply the renaming or moving in the library's organize template, so seeding isn't interrupted. Canceling deletes only the qB task, not downloaded or incomplete files.
- A file is imported only when qB reports it complete and is no longer moving or checking it. After Peach confirms completion, removing the torrent doesn't affect the import. If the task is deleted before that, Peach reports that the task was deleted and doesn't guess from leftover files that the download finished.
- Don't turn on qB's automatic torrent management, and don't let categories move tasks to a different save directory; otherwise the mapping won't match.
- The built-in "Download" app on fnOS has no public, stable REST API. Use a supported standalone BitTorrent client.
- If qB uses self-signed HTTPS, it needs a valid certificate; plain HTTP on the LAN is simpler.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| The settings page has no qBittorrent channel | Whether the address, account, save path, and library directory are all filled in; whether the qB Web UI is reachable |
| A submitted task doesn't appear in qB | The qB Web UI log, save directory permissions, and whether the magnet link is valid |
| The download finished but Peach didn't import it | Whether the "Matching library root" is that local, SMB, or WebDAV directory; whether the account can read the file |
| Imported into the wrong directory | Whether qB changed the save path; the save directory itself must match a library directory |
| The task shows "The task was deleted from the downloader" | Whether qB removed the finished torrent; whether the file is still in the save directory |
