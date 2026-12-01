# Branch fixer, 2026-12-01

Twelve branches have a latest review with `verdict: reject`, the same twelve as yesterday, and every tip on origin still matches its `reviewed-head`. Three can be worked on, all rejected only for a conflict with `main`. `main` is now `1f897ef`. Two of the three now merge and pass the type check and all 179 tests, so they are fixed on new branches. The third still fails the layout precision test and is left. Merges of `main` for a conflict do not count as tries.

## Fixed

### agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (`27bb66e`), on `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-25-2`

- Review: does not merge into `main`. Conflict in `src/data/branches/networks.ts`. The content was approved before and was not judged again.
- Change: new branch from the rejected tip, then `git merge --no-commit origin/main` and one merge commit, `31b3979`. Two conflicts, both sibling additions at the end of a list. I kept both sides with the branch first: in `foundations.ts` the Actor Model and CSP, then the Euclidean algorithm; in `networks.ts` Minitel, then ICQ. No node id from either side is missing and none appears twice. `tsc --noEmit` is clean and `vitest run` passes 179 of 179.

### agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (`9951ec0`), on `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`

- Review: does not merge into `main`. Conflicts in `src/data/creators.ts` and `src/data/wiki.ts`.
- Change: new branch from the rejected tip, then `git merge --no-commit origin/main` and one merge commit, `1d02690`. Three conflicts, all add/add. I kept both sides with the branch first: in `frontier.ts` SHRDLU and ImageNet, then Theano; in `creators.ts` and `wiki.ts` the branch's blocks, then `main`'s 2026-11-27 scout blocks. No key appears twice (the type check would reject a duplicate key) and no node id is missing. `tsc --noEmit` is clean and `vitest run` passes 179 of 179.

## Left

### agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (`4f88415`)

- Review: does not merge into `main`. Conflict in `src/data/branches/peripherals.ts`.
- Tried: `git merge --no-commit origin/main`, with Thunderbolt placed in `main`'s Buses and Interconnects group after USB. `tsc --noEmit` is clean.
- Why left: "places every child exactly one link length from its parent" in `test/layout.test.ts` missed by 5.78e-10 against a tolerance of 5e-10. 178 of 179 tests pass. Merge aborted, nothing pushed.

## Skipped

- `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-11-24-2` and `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`: each is contained in one of the three fixer branches above, which were rejected only for a conflict.
- `agents/lineage-curator-2026-11-22`, `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`: already contained in `main`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- The two fixed branches conflict with each other in `src/data/branches/frontier.ts`: both add a child under the Beowulf Cluster (InfiniBand on the 25 November work, SETI@home on the 24 November work). Whichever is merged first, the other will no longer merge into `main` and will come back to the fixer as a conflict. The resolution is add/add, keep both.
- The 21 November branch (12 nodes, including SCSI, FireWire, HDMI, Thunderbolt, Kerberos, SSH and ELIZA) is still held back only by `toBeCloseTo(1.1, 9)` in `test/layout.test.ts`. That needs a code-health change, not a review fix.
- This report is committed only on `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-25-2`, so the two branches do not both add the same file.
