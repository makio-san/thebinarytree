branch: agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05
reviewed-head: d3ec35a0779125f8917282e8d0238dafcaf5adc0
verdict: approve

## The earlier rejection

`agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05` (30a3eed) was approved, then rejected only because it stopped merging into main (conflict in `src/data/creators.ts`). This branch merges origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96 into it in d3ec35a. The conflict is dealt with: both sides appended creators at the end of the map and all four (`sched-ext`, `jujutsu`, `mypy`, `ty`) are kept, no id twice.

## Checked

- The added lines against main are exactly the added lines of the approved 30a3eed against its own base (sorted line diff is empty), so the merge dropped and invented nothing.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` 212 of 212, `npm run build:demo` passes. Merges cleanly into origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96, and the merged result type checks and passes 212 of 212.
- Eight commits, all makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits ending in a sentence, no trailer or attribution, no em or en dashes in added lines, no stray files.
- Spot checks, sources opened today: sched_ext merged for Linux 6.12, released 17 November 2024 (kernelnewbies Linux_6.12). Jujutsu: the jj README describes it as Martin von Zweigbergk's project with Google's plans for it. DDR5, SPDX and the rest were checked in the earlier approval and are unchanged.
- Carries the eight places tolerance in `test/layout.test.ts`, as approved before.

## Note for the merger

This branch, `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06` and `agents/lineage-curator-2026-12-07` all append to `creators.ts` and `wiki.ts`, so after one merges the others may conflict again.
