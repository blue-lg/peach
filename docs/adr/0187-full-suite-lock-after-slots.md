<!-- translated-from: docs/zh-CN/adr/0187-full-suite-lock-after-slots.md sha256:cbd78be10b0d -->

# ADR-0187: A local full run gathers its slots before queuing for the full-suite lock, and the integration re-check that holds the lock uses slots first

**English** · [简体中文](../zh-CN/adr/0187-full-suite-lock-after-slots.md)

- Status: Accepted
- Date: 2026-12-03
- Revises: [ADR-0172](0172-machine-wide-test-slots.md) (point 3, "the test entry point waits for `full-suite.lock` with no limit": `integrate` now does the same; point 5, "take `full-suite.lock` first, then the same-state verification lock, then machine-wide slots": a local full run now gathers its slots before queuing for the lock); [ADR-0185](0185-test-slot-reservation-and-backfill.md) (point 1, "once it has every slot, it takes their use locks and starts": a full run queues for the full-suite lock between those two steps; points 2 and 3: the integration re-check that holds the full-suite lock uses slots without an estimate, and nothing backfills while a run waits for the full-suite lock)
- Relations: [ADR-0128](0128-test-selection-contracts-and-verified-mainline.md) point 4, "full-suite proofs and Git integration exclude each other", doesn't change; the slot count, how many slots a run takes, and release on process exit don't change

## Context

`full-suite.lock` makes full-suite proofs and Git integration in the same repository exclude each other: `integrate` rebases and re-checks while it holds the lock, so a re-check that passes is guaranteed to merge. ADR-0172 fixed the lock order: take the full-suite lock first, then queue for machine-wide slots, so that one run never holds slots while waiting for the lock as another holds the lock while waiting for slots.

On 2026-12-03 a full run took the full-suite lock at 20:26, then queued for slots and only started at 21:09; for 43 minutes the lock was held with nothing running. In the same window, an `integrate` that was 0 commits behind and needed no re-check waited the full 1800 seconds and timed out 3 times in a row, merging only on the 4th try. A timeout throws away the queue ticket, so each retry goes to the back of the queue. The test entry point dropped its lock wait limit long ago (ADR-0172 point 3), but `integrate` still hard-coded 1800 seconds with no command-line override.

Simply queuing for slots before taking the lock would bring the mutual wait back: the full run holds slots while waiting for the lock, and the `integrate` holding the lock needs a slot for its re-check. The scheduling rules have to fix both the idle lock and that mutual wait.

## Decision

1. **A local full run gathers its slots first, then queues for the full-suite lock.** The order is: slot ownership → wait for any backfill borrowers to give slots back → `full-suite.lock` → slot use locks → the same-state verification lock. While it queues for slots it doesn't hold the full-suite lock, so an integration can take the lock and merge first. The same-state verification lock has always failed at once when it's busy and takes no part in waiting.
2. **While waiting for the full-suite lock, it holds ownership but not use.** Its slots are shown as "all slots held, waiting for the full-suite lock" and aren't lent to backfills: there's no telling when it will start, and lending them would make it wait for the borrower after it gets the lock.
3. **The integration re-check that holds the full-suite lock uses slots first.** The re-check launched by `integrate` (`--full-lock-held`) doesn't queue. It takes as many free use locks as it needs in one go, including slots held by the head of the queue or by a full run waiting for the lock. If it can't get them all, it puts them all back instead of holding some while waiting for the rest. While it waits, other runs take no new use locks, a run that had taken some before starting puts them back, and backfilling pauses. Only one process holds the full-suite lock at a time, so re-checks never compete with each other.
4. **`integrate` waits for the full-suite lock with no limit by default.** As with the test entry point, it queues in arrival order; `--lock-timeout <seconds>` sets a limit, and 0 returns at once when the lock is busy.
5. **A reusable record skips the slot queue.** When a resumed run, or `auto` that picks the full suite, finds a valid record for the current state, it reuses it and returns at once. Slots are sized from all selected files: a resumed run that will actually run fewer still takes every slot, and the plan isn't redone inside the lock.
6. CI jobs, child processes of a run that holds slots, and runner calls made from test cases don't queue for slots and only take the full-suite lock, as before.

## Why nothing waits on itself

- A full run waiting for the lock only waits for whoever holds the full-suite lock. That's either a running full run (it already has every lock and releases them when it ends) or `integrate` (which only waits for its own re-check).
- The re-check only waits for use locks. Use locks are only ever held by three kinds of run: a running run (which waits for no other lock and releases when it ends); the head of the queue about to start (which puts them back when it sees the re-check's request); and a backfill borrower (running, and releasing when it ends). A full run waiting for the lock holds no use locks.
- So every chain of waits ends at a run that is running and waiting for nothing, and no cycle can form.

## Worst case

- **Integration waiting for the lock**: it only waits for a running full run and for integrations ahead of it in the lock queue, never for a full run still queuing for slots. A full run joins the lock queue only after it has all its slots, and only one run can hold every slot at a time, so at most one full run can be ahead of an integration in the lock queue.
- **Re-check waiting for slots**: it only waits for runs already running at that moment to end; the head of the queue, full runs waiting for the lock and new backfills all let it go first. It holds the full-suite lock meanwhile. Before, the re-check had to reach the head of the slot queue before it could start.
- **Full run waiting for the lock**: it holds every slot while waiting for the integrations ahead of it in the lock queue. Those integrations can only use these slots for their re-checks; otherwise the slots sit idle and backfilling pauses. The bound is the sum of those integrations' durations. A full run couldn't start while an integration is changing code anyway; this is the cost of the exclusion.
- **A resumed run takes extra slots**: a resumed full run takes every slot based on all selected files, holding at most a few extra slots for as long as it runs.
- If a re-check or a holder process hangs, everyone waits, as in ADR-0172, and the pid in the holder report is left to a person to judge.

## Rejected alternatives

- **The full run lends its lock to integrations while it queues for slots.** When it takes the lock back it still holds slots while waiting for the lock, so the re-check's mutual wait remains; and an integration may have rebased this branch meanwhile, which means handling a stale snapshot.
- **Split the full-suite lock into a "queue" lock and a "run" lock.** The queue part is the slot queue itself; an extra lock only adds another ordering constraint, and the mutual wait still needs the re-check to go first.
- **Queue for slots first, but keep the use locks while waiting for the lock.** The re-check holding the lock can't get a slot, and the two wait on each other.
- **The integration re-check takes no slots at all.** When the other slots are held by other `auto` runs, more heavy runs run at once than there are slots, bringing back the timeout false failures from before ADR-0172.
- **Only raise `integrate`'s lock wait limit.** That leaves the lock idle while a full run queues for slots.

## Consequences

- A full run queuing for slots no longer holds back integrations, and integration re-checks no longer queue for slots.
- The wait report shows two new states: "all slots held, waiting for the full-suite lock" and "in use by the integration re-check that holds the full-suite lock". The slot folder gains a record next to `priority.lock` meaning a re-check is waiting for slots.
- During the transition, branches not yet rebased onto the new version still take the lock first and then queue for slots. If one of them holds the lock while queuing for slots and a full run on the new version has all slots and waits for the lock, both wait forever. The holder report shows the full run waiting for the lock and the pid of the lock holder; ending either one clears it. It no longer happens once those branches are rebased onto the new version.
