<!-- translated-from: docs/zh-CN/adr/0186-reference-sources-keep-no-third-party-text.md sha256:a78e54e6783a -->

# ADR-0186: Reference sources are registered without storing their text, record licenses, and let authors opt out

**English** · [简体中文](../zh-CN/adr/0186-reference-sources-keep-no-third-party-text.md)

- Status: Accepted
- Date: 2026-12-03
- Relations: Prompted by [#980](https://github.com/peach-mitao/peach/issues/980), tracked in [#986](https://github.com/peach-mitao/peach/issues/986)

## Context

Peach regularly looks at how similar projects and design references change, borrows ideas, and credits them in the third-party notices. `docs/reference-sources.json` registers the sources, `scripts/check_reference_updates.py` checks them on a cadence, and the pre-release check `scripts/release_review.py` goes through them as well.

The old approach stored the full text of every source in `docs/reference-snapshots/` and compared the live content against it. On 2026-12-03 there were 70 registered sources and 144 files, about 1.9 MB, of which 60 were verbatim copies of third-party text.

#980 exposed the problems with this approach:

- SakuraMedia had switched to PolyForm Noncommercial 1.0.0, yet the AGPL repository held the full text of its README without the license terms.
- Licenses weren't recorded at registration, so the third-party notices got its license wrong, and the checks couldn't notice an upstream license change.
- When an author asked us to stop tracking, the only option was deleting the entry, which could later be registered again.

Checking every entry showed that among the other copies, 8 had no open license (Vercel website pages and two repositories without a license file), 1 came from a repository that can no longer be accessed, and 13 were GPL-3.0 or AGPL-3.0 texts stored without their license.

## Decision

**1. The repository stores no third-party text.** Entries record only the SHA-256, the check date, the Git revision, the license, the purpose, and where the source is used. The verbatim copies are deleted from the repository; `docs/reference-snapshots/` holds only evidence notes we wrote ourselves, and an entry points to its note with the `note` field. Git history from before the migration isn't rewritten.

**2. Text for line-by-line comparison is cached locally.** The cache lives in `state/reference-snapshots/<source id>` under the Peach data directory; it isn't in Git and isn't shipped in any artifact. A cached copy counts as the old text only when it matches the registered hash: when a check finds the live content equal to the entry, it fills the cache, and `accept` after a human review writes the new text. A machine without a cache still runs the checks and, when something changed, reports only the hash and links. When the revision of a GitHub source moves, the check prints a compare link between the old and new commits.

**3. Every entry records its license.** `license.id` takes the SPDX identifier GitHub detects; a repository without a license file gets the SPDX value `NONE`, and one that can't be verified gets `NOASSERTION`. GitHub sources also record the path and blob of the license file at the registered revision (`null` without one). When the revision moves, the check looks up the license file at the new revision and reports any change; `accept` then refuses until `--license` names the new license. The license file at a given commit can't change, so nothing is looked up while the revision stays put.

**4. Authors can opt out.** The entry is reduced to `id`, `name`, `url`, and `opted_out` (the date and a link to the request). The checks, the pre-release check, and `accept` all skip it, and validation rejects registering the same repository as a tracked source again. The local cache is deleted, and the third-party notices say tracking has stopped. Ideas already borrowed and their credits stay.

## Rejected alternatives

- **Keep the full text of permissively licensed sources in the repository, with their license.** MIT, Apache-2.0, BSD, and similar licenses allow it, but the text only serves the maintainer's comparison of changes and is of no use to users; for the 46 sources with a revision, the compare link already shows what changed; and a license can change later: SakuraMedia was GPL-3.0 when referenced in September and PolyForm Noncommercial by October. Deciding by license class whether to store text is exactly the step that went wrong this time.
- **Permissive sources in the repository, the rest local.** Two storage rules to maintain, and the risk of misclassifying a license remains.
- **Store no text at all, only hashes and links.** Sources without a revision, such as the BoardUI registry and Vercel pages, would show that they changed but not what changed.
- **Rewrite Git history to remove the old copies.** It needs a force push of public history and affects every clone and open PR, which is beyond the scope of this decision.

## Consequences

- On a new machine or without a cache, a change in a source without a revision shows only the hash and links; the cache fills itself after one passing check. Sources with a revision are unaffected.
- License checks use the anonymous GitHub API, limited to 60 calls per hour. It is only called when a revision moves; when the limit runs out, that item is recorded as not obtained and other sources aren't affected.
- License identifiers follow GitHub's detection, so `GPL-3.0` and the like don't distinguish only from or-later. Sources that declare a license only in the README and have no license file explain the basis in `license.note`.
- The `open-claude-ui-license` entry existed only to keep the LICENSE text; the license fields replace it, so it is removed. The READMEs of immich, Bruno, and Hoppscotch were unchanged, so their revisions were added.
- The `peach-reference-evidence` skill describes registration, opting out, and `accept`; `tests/test_reference_updates.py` checks that the registry is valid and that the repository has no `upstream/` directory.
