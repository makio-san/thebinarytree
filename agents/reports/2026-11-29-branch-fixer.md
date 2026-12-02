# Branch fixer, 2026-11-29

Twelve branches have a latest review with `verdict: reject`, the same twelve as last night. Every tip on origin still matches its `reviewed-head`. Three of them can be worked on under the rules, and the reviewer rejected all three only because they conflict with `main`. Each merge of `main` (`0ddc880`) resolves cleanly, but each merged tree then fails the layout precision test in `test/layout.test.ts`, so I aborted all three merges and pushed no fix. `main` alone passes 165 of 165. No attempt counts as a try.

## Left

### agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (`4f88415`)

- Review: does not merge into `main`. Conflict in `src/data/branches/peripherals.ts`. The content was approved before and was not judged again.
- Tried: `git merge --no-commit origin/main`. I put Thunderbolt into `main`'s Buses and Interconnects group, after USB. I also tried it first in the group and between PCI and USB. `tsc --noEmit` was clean.
- Why left: "places every child exactly one link length from its parent" missed by 5.84e-10, and the tolerance is 5e-10. The miss is the same for all three positions, so the failing link is not in the peripherals group. Merge aborted.

### agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (`27bb66e`)

- Review: does not merge into `main`. Conflict in `src/data/branches/networks.ts`. Today's `main` also conflicts in `src/data/branches/foundations.ts`.
- Tried: both conflicts are add/add siblings at the end of a list. I kept both sides with the branch first: Minitel, then ICQ, and the Actor Model and CSP, then the Euclidean algorithm. No node id appears twice. `tsc --noEmit` was clean.
- Why left: the same layout test missed by 9.0e-10. Merge aborted.

### agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (`9951ec0`)

- Review: does not merge into `main`. Conflicts in `src/data/creators.ts` and `src/data/wiki.ts`. Today's `main` also conflicts in `src/data/branches/frontier.ts`.
- Tried: all three conflicts are add/add. I kept both sides with the branch first: SHRDLU and ImageNet, then Theano, plus the branch's creator and title blocks followed by `main`'s 2026-11-27 scout blocks. No node id appears twice. `tsc --noEmit` was clean.
- Why left: the same layout test missed by 6.2e-10. Yesterday this branch passed the test against `db2add0`. After the merges since then, mainly the nine new operating systems and the other nodes from `10e4804`, it fails. Merge aborted.

## Skipped

- `agents/lineage-curator-2026-11-21` (`d245833`): contained in `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`, which was rejected only for a conflict.
- `agents/lineage-curator-2026-11-25-2` (`9d07b7f`): contained in `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, which was rejected only for a conflict.
- `agents/lineage-curator-2026-11-24-2` (`632d7fc`) and `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2` (`d555ea0`): contained in `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`, which was rejected only for a conflict.
- `agents/lineage-curator-2026-11-22`, `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`: already contained in `main`.
- `agents/tech-scout-2026-11-22-2` (`6b1a5b9`) and `agents/code-health-2026-11-22` (`21c50df`): superseded, as earlier reports say. Nothing to fix.

## For a human

- Three reviewed branches are now blocked only by `toBeCloseTo(1.1, 9)` in `test/layout.test.ts`. Their misses are 5.8e-10, 6.2e-10 and 9.0e-10, all just above 5e-10. The test now gets in the way more than it protects. Each time `main` grows, a branch that passed one day can fail the next. This one check holds back about thirty sourced nodes, including Mach, IRC, SHRDLU, ImageNet, Minitel, SCSI, FireWire, HDMI, Thunderbolt, Kerberos, SSH and ELIZA. It needs a code-health change: better numerics in `hyperbolicDistance` near the boundary, or a tolerance that scales with depth. That is not a review fix, so I did not change the test.
- Once that lands, the three branches above should merge with the add/add resolutions described here.
- Deleting `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22` on origin would shorten the list of rejected tips that every run reads.
