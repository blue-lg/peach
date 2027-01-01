<!-- translated-from: docs/zh-CN/adr/0189-segmented-playback-on-cold-remux-cache.md sha256:e5db7fee76c7 -->

# ADR-0189: Start compatible playback according to cache availability

**English** · [简体中文](../zh-CN/adr/0189-segmented-playback-on-cold-remux-cache.md)

- Status: Accepted
- Date: 2026-12-05
- Revises: The remux startup policy in [ADR-0163](0163-browser-reports-decoding-capability.md).

## Context

Waiting for a whole-file remux delays the first frame for containers such as TS. Large files can take minutes before playback starts.

## Decision

A source that needs remuxing starts in segments when a segment plan is available. If a complete MP4 cache exists and the browser can decode its video, serve it using HTTP Range. The source size and modification time identify its cache version. Existing rules govern direct play, original-file trials, and fallback when segmentation is unavailable.

**Prepare compatible playback files when idle** is off by default. When enabled, scanning or directly importing a new local video adds it to the existing idle queue. The worker prepares an MP4 only for sources that allow unmetered reads and have a video stream it can copy. Audio is converted to AAC when needed. The worker respects the configured hours, playback and library processing priority, update pauses, and disk space checks. Interrupted work restarts in a later idle period.

## Consequences

First playback can process only the requested segments. Idle preparation can reduce later real-time processing, at the cost of another source read and enough space for a complete copy.
