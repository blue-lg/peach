<!-- translated-from: docs/zh-CN/adr/0185-test-slot-reservation-and-backfill.md sha256:1be8b52ebe14 -->

# ADR-0185: The head of the queue holds machine-wide test slots, and short runs that fit backfill them

**English** · [简体中文](../zh-CN/adr/0185-test-slot-reservation-and-backfill.md)

- Status: Accepted
- Date: 2026-12-03
- Revises: [ADR-0172](0172-machine-wide-test-slots.md) (point 3, "only the run at the front of the queue takes slots, and later runs don't jump the queue", and point 5, "multiple slots are only taken in numeric order": the head of the queue takes whichever slot frees up, and a slot it holds but can't use yet may be lent to a short run expected to finish in time)
- Revised by: [ADR-0187](0187-full-suite-lock-after-slots.md) (points 1, 2 and 3: a local full run queues for the full-suite lock between gathering ownership and taking use locks; the integration re-check that holds the lock uses slots without an estimate; nothing backfills while a run waits for the full-suite lock)
- Relations: The slot count, how many slots a run takes, release on process exit, lock order, and the environment fingerprint (ADR-0172 points 1, 2, 4, 6 and 7) don't change

## Context

ADR-0172 made the test entry point queue for machine-wide slots strictly in order of arrival: only the head of the queue takes slots, and a run that needs several slots takes them in numeric order starting from slot 1. If slot 1 is busy, it doesn't take a free slot 2 either.

Observed on 2026-12-03: with 2 slots, slot 1 was held by an `auto` run and the head of the queue was an `auto` run that needed both. Slot 2 sat idle for more than 30 minutes while `auto` runs and focused debugging runs that needed only 1 slot waited behind it. The rules forbid jumping the queue by hand or changing `PEACH_TEST_SLOTS`, so the scheduling rule itself has to change.

Backfilling lets short runs use the idle slot first, but a run that needs several slots might then never get in. The rule has to settle that trade-off.

## Decision

1. **The head of the queue takes slots first and keeps what it gets.** Each slot has two operating-system file locks: `slot-<n>.lock` for ownership and `slot-<n>.lend.lock` for use. A normal run takes both. Only the head of the queue takes ownership locks: it takes whichever slot frees up, keeps a partial set, and writes a "held by the head of the queue" record next to each one. Once it owns enough slots, it takes their use locks and starts (from ADR-0187, a local full run queues for the full-suite lock between these two steps). At most one run holds a partial set at any time, so two multi-slot runs can't each hold a part and wait for each other.
2. **Backfill only borrows slots the head holds but can't use yet.** A later ticket that needs 1 slot may borrow the use lock of such a slot while the head keeps ownership. When the borrower finishes or its process exits, the use lock goes back to the head. Nothing is lent once the head owns all the slots it needs, or can get them right away (from ADR-0187, the integration re-check that holds the full-suite lock isn't bound by this and uses free use locks directly).
3. **Backfill only when it is expected to finish in time.** The waiting window is how long the head still has to wait for the slots it needs. Each other holder writes its expected wall-clock seconds; its remaining time is that estimate minus its elapsed time, and a holder past its estimate counts as 0. If the head still lacks k slots, the window is the k-th earliest expected finish. Only a ticket whose estimate is no longer than the window may borrow. There is no backfill when a holder has no estimate, when a slot has no live record (just freed or changing hands), or when the borrower itself can't be estimated (from ADR-0187, nor while a run waits for the full-suite lock). After taking the use lock the borrower checks again and gives the lock back at once if the head has just got all its slots.
4. **Estimates come from this machine's measurements.** The runner estimates wall-clock time from the shared per-machine measurements in `test-timings.json` and the way this run is batched: the quick gates and the heavy files each count as one stretch in turn, and the normal shards go to whichever worker frees up first in dispatch order. If any pending file has never been measured, there is no estimate. Runs that take every slot as a full run does, focused debugging runs, isolated reruns, and `machine_lock.py` write no estimate, so nothing backfills while they hold slots.
5. **Backfills queue among themselves in order of arrival.** An earlier 1-slot ticket that would also fit borrows first; a ticket that can't be read counts as fitting and goes first.
6. **The waiting report states each slot's status.** It marks slots that are held normally, held by the head of the queue, or lent to a backfill, with the expected minutes left when known.

## Worst case

- When an estimate is wrong and a backfill overruns, the head still takes the first slot that frees up and keeps it, then waits only for the lent slot to come back. The head starts at most as late as the backfill runs past the moment the head could otherwise have started, which is never more than the backfill's own duration.
- No new run gets in during that time: nothing is lent once the head owns all the slots it needs, and once a holder is past its estimate the window is 0, so no ticket fits. The wait doesn't grow without bound. A holder or borrower that hangs without exiting still blocks indefinitely, as under ADR-0172, and the pid in the waiting report lets a person decide.
- Backfill doesn't change things for later runs that need several slots: they still reach the head of the queue in ticket order, and backfills take neither tickets nor ownership. At most, backfill delays them by the stretch above.

## Rejected alternatives

- **The head leaves free slots to later short runs instead of taking them.** Short runs can follow one after another, and a run that needs several slots might never get all of them.
- **The head releases slots it holds to short runs for a while.** A released slot goes to whoever grabs it first, so the head could lose slots it already had and the "keep what it gets" guarantee would be gone.
- **Backfill whenever a slot is free, without estimates.** When a backfill runs longer than the head's wait, the head waits for the whole backfill, and the worst case has no limit.

## Consequences

- When the head needs several slots and the other slots are held by runs that wrote estimates, an idle slot can go to an `auto` or explicit-domain run that fits, and the machine stays busier.
- The slot folder gains `slot-<n>.lend.lock` and its records. An older entry point only knows the ownership locks and writes no estimates, so nothing backfills while it holds a slot. It runs alongside a borrower only if the head exits before the borrower finishes and the older entry point then takes that slot; this stops once every worktree has rebased onto the new version.
- Estimates that are too short narrow the window and mean less backfill; estimates that are too long may make the head wait longer, bounded as in "Worst case".
