# Branch fixer, 2026-12-03

Eighteen branches have a latest review with `verdict: reject`, and every tip on origin still matches its `reviewed-head`. `main` is `5b1efb2`. Six could be worked on. Two are fixed on new branches; four still fail only the layout precision test after a clean conflict resolution, so their merges were aborted and nothing was pushed for them. Merges of `main` for a conflict do not count as tries.

The limit of three per run is read as three pushed fixes, not three attempts: the four layout blocked branches are the oldest, and counting them would keep newer, fixable work waiting for ever.

## Fixed

### agents/lineage-curator-2026-11-29-2 (`af1b57c`), on `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2`

- Review: does not merge into `main`. Conflicts in `src/data/creators.ts` and `src/data/wiki.ts`. The content was approved before and was not judged again.
- Change: new branch from the rejected tip, then `git merge --no-commit origin/main` and one merge commit, `68e2adb`. Both conflicts are add/add at the end of a map; I kept both sides, the branch's 28 and 29 November blocks first, then `main`'s 30 November scout block. No key appears twice (the 19 repeated keys in `wiki.ts` are the same ones `main` has, split across `WIKI_TITLES` and `WIKI_FILES`). `tsc --noEmit` is clean and `vitest run` passes 188 of 188. It also carries `agents/lineage-curator-2026-11-29`, which it contains.
- The layout test that blocked this branch on 1 December now passes on the merged tree.

### agents/lineage-curator-2026-12-02 (`86578ad`), on `agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02`

- Review: nine right single quotes in eight new summaries were saved double encoded as the bytes C3 A2 C2 80 C2 99 (dall-e, wii, unreal-engine, unity-engine, windows-phone, powershell twice, macbook-air, crowdstrike-outage).
- Change: commit `82b60c0` replaces each of the nine sequences with U+2019, the apostrophe the rest of the dataset uses. No wording changed. `grep -c $'\xc3\xa2'` over `src` now returns 0 everywhere, and a scan for any other double encoded sequence found none. The branch's reports and inbox files had none either. `tsc --noEmit` is clean and `vitest run` passes 188 of 188, on the branch and on the branch merged into `main`.

Both fixed branches merge cleanly into `main` together and the combined tree still passes 188 of 188.

## Left

All four were rejected only for a conflict with `main`. Each conflict resolved cleanly (sibling additions kept on both sides, branch first, no id or key twice) and `tsc --noEmit` was clean, but "places every child exactly one link length from its parent" in `test/layout.test.ts` fails on the merged tree, so each merge was aborted:

- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21` (`4f88415`): `peripherals.ts`, Thunderbolt placed in `main`'s Buses and Interconnects group after USB. Missed by 8.18e-10.
- `agents/lineage-curator-2026-11-30-2` (`7f3748c`): `frontier.ts` (GPT-2 and Mistral AI; Hopfield Network and Support Vector Machine), `operating-systems.ts` (Tizen and Nix, then webOS, GNOME, KDE and Alpine Linux), `creators.ts`, `wiki.ts`. Missed by 7.97e-10.
- `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2` (`1d02690`): `frontier.ts`, SETI@home and InfiniBand under the Beowulf Cluster. Missed by 8.21e-10.
- `agents/lineage-curator-2026-12-01-2` (`a2d4f66`): `security.ts` (ML-DSA and ML-KEM under post quantum), `creators.ts`, `wiki.ts`. Missed by 5.36e-10.

## Skipped

- Already in `main`: `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-11-22`, `agents/lineage-curator-2026-11-25-2`, `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`.
- Contained in a fixer branch rejected only for a conflict: `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`.
- `agents/lineage-curator-2026-11-29`: contained in `agents/lineage-curator-2026-11-29-2`, fixed above.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- `toBeCloseTo(1.1, 9)` in `test/layout.test.ts` still holds back four branches, and whether a branch passes depends on what else `main` holds that day (the 29 November work passes today after failing on 1 December). It needs a code-health change, either better numerics in `hyperbolicDistance` near the boundary or a tolerance that scales with depth. Changing the test is not a review fix, so I left it alone. This is the sixth run in a row blocked by it.
- The local `main` in `/Users/esma/Developer/the-binary-tree` is two commits ahead of `origin/main` (`eea66e6` and `3c6325f`, the portrait finder run of 2026-12-03 committed straight onto `main`) and could not be fast forwarded. I worked in a separate worktree from `origin/main` and left those commits alone.
- This report is committed only on the 2 December fix branch.
