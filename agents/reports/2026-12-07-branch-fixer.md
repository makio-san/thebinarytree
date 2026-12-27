# Branch fixer, 2026-12-07

`origin/main` is `811e4d9`. Twenty nine branches have a latest review with `verdict: reject`. Every tip on origin still matches its `reviewed-head`. Four rejections are new since the last run, all from `agents/release-reviewer-2026-12-06-2`. I took the three oldest, as the cap allows, and worked in separate worktrees branched from origin.

## Fixed

### agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05 (`30a3eed`), on `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05`

- Review: approved earlier, now rejected only because it no longer merges into main; conflict in `src/data/creators.ts`.
- Change: merged `origin/main` (`d3ec35a`). Both sides only appended creators at the end of the map (`sched-ext`, `jujutsu` from the branch; `mypy`, `ty` from main), so I kept all four. No id appears twice.
- `tsc --noEmit` clean, `vitest run` 212 of 212. This branch carries the eight decimal places change to `test/layout.test.ts`, which is why it passes.

### agents/lineage-curator-2026-12-06 (`fda9ad5`), on `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06`

- Review: approved earlier, now rejected only for a conflict in `src/data/branches/languages.ts` (the reviewer names one file; the merge with today's main also conflicts in `src/data/branches/mobile.ts`).
- `languages.ts`: the branch adds `ruff` and main adds `mypy` (with child `ty`) as new siblings in the same Python children list. I kept both, `ruff` first.
- `mobile.ts`: the branch adds the `rp2040` child to the Raspberry Pi node; main's fact checker (`da08b2d`) replaced that node's facts. I kept main's facts ("Over 75 million sold by March 2026", "The best-selling British computer since 2015") and the branch's `rp2040` child.
- Merge commit `a671989`. `tsc --noEmit` clean, `vitest run` 212 of 212.

## Left

- `agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02`: rejected only for a conflict in `creators.ts`, which resolves cleanly (both sides append). But the merged tree fails "places every child exactly one link length from its parent" in `test/layout.test.ts` (1.099999998 against 1.1 at nine places), so I aborted the merge rather than commit a red tree. Same cause as the four branches below.
- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-30-2`, `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`, `agents/lineage-curator-2026-12-01-2`: rejected only for a conflict; earlier attempts failed the same layout test. The eight places change has still not reached main, so I did not try again.
- `agents/tech-scout-2026-12-06-2`: two summary fixes (Hyper-V's Azure clause from memory, E Ink's "most e-readers"). Not started because of the three per run cap; the next run should take it first.
- `agents/preview-refresher-2026-12-03` and `agents/preview-refresher-2026-12-04`: superseded, as the 2026-12-06 report says; the next preview refresher run should redraw from main.

## Skipped

- Already in main: `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`, `agents/lineage-curator-2026-11-22`, `agents/lineage-curator-2026-11-25-2`, `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-12-03-2`, `agents/web-reader-2026-12-03`, `agents/web-reader-2026-12-05`.
- Contained in a fixer branch that is not rejected: `agents/lineage-curator-2026-11-29`, `agents/lineage-curator-2026-11-29-2`, `agents/lineage-curator-2026-12-05-2`, `agents/tech-scout-2026-12-06`.
- Contained in a fixer branch rejected only for a conflict (listed under Left): `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`, `agents/lineage-curator-2026-12-02`, `agents/lineage-curator-2026-12-05`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- Six branches now wait on the layout tolerance. Merging the fixed `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05` first would bring the eight places change into main and unblock them.
- The two fixed branches each merge main separately, so whichever lands second may conflict again at the end of `creators.ts`.
- This report is committed only on the lineage-curator-2026-12-06 fix branch.
