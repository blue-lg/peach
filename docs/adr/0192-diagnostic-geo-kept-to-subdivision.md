<!-- translated-from: docs/zh-CN/adr/0192-diagnostic-geo-kept-to-subdivision.md sha256:be8b1e535f27 -->

# ADR-0192: Diagnostic geo data is kept down to the province

**English** · [简体中文](../zh-CN/adr/0192-diagnostic-geo-kept-to-subdivision.md)

- Status: Accepted
- Date: 2026-12-05
- Revises: [ADR-0157](0157-diagnostic-instances-and-research-receipts.md) ("remove `user.geo`" becomes removing only the city, keeping the country and province)

## Context

ADR-0157 required the error project and the research project to remove `user.geo`. The rule configured on the receiving end as `[$user.geo]` didn't take effect: the receiving service infers geo data from the connecting IP even when IP storage is off, and scrubbing rules have to match individual fields. Events kept carrying the country and city. The maintainer wants to see how users are distributed by region, but a city-level location together with a long-lived random instance ID is enough to point to an individual in a small city.

## Decision

**1. Keep the country and province, remove the city.** Both projects configure `[Remove] [Anything] from [$user.geo.city]`, keeping `country_code`, `region`, and `subdivision`.

**2. Don't store IP addresses.** Both projects turn on "Prevent Storing of IP Addresses"; geo inference uses the connecting IP only at ingestion.

**3. Tell users.** The technical diagnostics and community program descriptions state that the receiving end stores the country and province inferred from the connecting IP.

## Rejected alternatives

- **Remove everything.** The user distribution would be invisible, so there would be no basis for deciding which regions to prioritize for languages, mirrors, and download channels.
- **Keep everything.** A city plus an instance ID is too identifying, and doesn't match the published descriptions.

## Consequences

- Events already stored still carry the city until the receiving end's retention expires; the rule only applies to new events.
- Count logs and version logs carry no geo data, so the user distribution can only be seen from error events and research snapshots, whose coverage depends on the quota.
