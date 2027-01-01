<!-- translated-from: docs/zh-CN/adr/0191-diagnostic-counts-not-flushed-on-exit.md sha256:cd0a434b0af3 -->

# ADR-0191: Diagnostic counts are not submitted early on exit

**English** · [简体中文](../zh-CN/adr/0191-diagnostic-counts-not-flushed-on-exit.md)

- Status: Accepted
- Date: 2026-12-05
- Revises: [ADR-0132](0132-diagnostics-counts-via-logs-and-sessions.md) (fault counts "merged into a count log on normal exit": on exit they are only saved, not submitted)

## Context

ADR-0132 merges fault occurrences into a count log every 6 hours or on normal exit. When `peach serve` can't start (the port is taken, or there's no permission to listen), the process exits right after starting, and the tray relaunches it every 2–10 seconds. Each new process records startup diagnostics and submits a batch of count logs as soon as it exits. Of about sixty thousand count logs in two weeks, more than 80% came from such restart loops, and a handful of machines used up the log quota.

## Decision

**1. Only save on exit.** A normal exit merges in-process counts into the local aggregate file and sends first events postponed within the quota. Count logs are still submitted at the 6-hour interval or when the UTC day changes, by the next process or the next timed check.

**2. Tray relaunch backoff.** When a child service exits without ever passing a health check, the first relaunch is immediate; later ones are delayed starting at 5 seconds, doubling, capped at 300 seconds. The streak resets after a passed health check, a manual stop, or a service configuration reload.

## Rejected alternatives

- **Rely only on the tray backoff.** The command line, the headless server, and other supervisors can also restart the process repeatedly, so the reporting module should keep its own submission pace.
- **Limit per process.** Each new process starts with fresh counts, which doesn't stop a restart loop.

## Consequences

- Each machine submits at most one batch of count logs per diagnostic key every 6 hours, regardless of how many times processes start.
- When the last process exits and doesn't start again, counts not yet due stay on the local computer and are submitted after the next start; uninstalling completely loses them.
- A service that can't start waits at most 300 seconds between relaunches, and the tray log states when the next relaunch is.
