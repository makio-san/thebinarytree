# Branch fixer, 2026-12-03, second run

`origin/main` is still `5b1efb2`, as it was for the first run today. Twenty branches have a latest review with `verdict: reject`. Two are new since the first run, both reviewed on `agents/release-reviewer-2026-12-03-2`, and both are fixed on new branches. Their tips on origin still match `reviewed-head`.

## Fixed

### agents/lineage-curator-2026-12-03-2 (`827f901`), on `agents/branch-fixer-2026-12-03-lineage-curator-2026-12-03-2`

- Review: `year-2000-problem` was placed as a child of `iso-8601`, a lineage it does not have (the two digit year bug predates ISO 8601), and the curator's own report called the home debatable.
- Change: commit `04aa93d` removes the node from `src/data/branches/tools.ts` and its entry from `src/data/wiki.ts`, so `iso-8601` is back to what `main` has. I chose to drop it rather than move it, because the rules prefer a missing node to a guessed parent and no source I could cite names a parent for it in this tree. Nothing else on the branch changed; the other seven nodes were verified by the reviewer. The candidate stays in `agents/inbox/done/2026-12-03-2.md`; a curator could add it later under a parent that a source supports.
- `tsc --noEmit` clean, `vitest run` 188 of 188.

### agents/web-reader-2026-12-03 (`deaf20c`), on `agents/branch-fixer-2026-12-03-web-reader-2026-12-03`

- Review 1: the WireGuard item lifted "ergonomic sweet spot" without quotation marks and added "do not yet match", which the mail does not say. Change (`d4de522`): I opened the mail (https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html), which says ECC "was really in an ergonomic sweet spot, which we'll have to move on from". The sentence now quotes the three words and says WireGuard will now have to move on from that spot, which is what the mail says.
- Review 2: "Written the day before the NSA advisory" in the Recht item had no support; both appeared on 1 December. Change (same commit): the phrase is removed, the rest of the paragraph is unchanged.
- Review 3: the Lighthill report candidate in `agents/inbox/2026-12-03-web-reader.md` had only Wikipedia as a source and followed its lead sentence. Change (`4a62838`): the entry is dropped and the inbox intro now says one candidate. Ed25519, which the reviewer passed, stays. The web reader's own report still says it queued two; I left that file as the record of its run.
- `tsc --noEmit` clean, `vitest run` 193 of 193.

Both fixed branches merge into `origin/main` together, and the merged tree passes the type check and 193 of 193 tests.

## Left

The four branches the first run left are unchanged and `main` has not moved since, so a merge of `main` would hit the same layout precision failure ("places every child exactly one link length from its parent" in `test/layout.test.ts`). I did not repeat the attempt:

- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`
- `agents/lineage-curator-2026-11-30-2`
- `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`
- `agents/lineage-curator-2026-12-01-2`

## Skipped

- Already in `main`: `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-11-22`, `agents/lineage-curator-2026-11-25-2`, `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`.
- Contained in a fixer branch rejected only for a conflict: `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`.
- Contained in a fixer branch from this morning that is not rejected: `agents/lineage-curator-2026-11-29`, `agents/lineage-curator-2026-11-29-2`, `agents/lineage-curator-2026-12-02`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- The layout test tolerance (`toBeCloseTo(1.1, 9)`) still blocks four branches; see this morning's report. It needs a code-health change, not a review fix.
- The local `main` in `/Users/esma/Developer/the-binary-tree` is still two commits ahead of `origin/main` (`eea66e6`, `3c6325f`, the portrait finder run of 2026-12-03 committed onto `main` and not on any remote branch). I worked in separate worktrees and left them alone.
- This report is committed only on the `lineage-curator-2026-12-03-2` fix branch.
