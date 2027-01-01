<!-- translated-from: docs/zh-CN/adr/0188-macos-confirm-cached-updates.md sha256:0dd7e397b4ce -->

# ADR-0188 Confirm cached macOS updates before installation

**English** · [简体中文](../zh-CN/adr/0188-macos-confirm-cached-updates.md)

- Status: Accepted
- Revises [ADR-0130](0130-macos-sparkle-in-app-update.md)
- Date: 2026-12-05

With automatic downloads enabled, Peach caches the archive selected by Sparkle after verifying its length and Ed25519 signature. Ordinary updates use Sparkle’s install, remind later, and skip controls. Deferring or quitting keeps the cached file. Skipping removes it and lets Sparkle remember the skipped version. Existing check-only and disabled preferences continue to apply.

After the user selects Install, Peach rechecks ledger compatibility, reserves the installation and waits for active tasks to save. A busy reservation or a timeout defers installation while services keep running. Once ready, Peach passes the cached archive to Sparkle through a temporary loopback URL for verification, extraction and restart. Sparkle’s automatic installation on quit remains disabled.

Release jobs sign the final XML after adding migration metadata, release notes and deltas. Earlier clients can read the signed feed. Updated clients accept only entries with verified feed signatures. For the initial transition, the publisher rebuilds unsigned feed history from the current full DMG.
