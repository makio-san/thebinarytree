branch: agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2
reviewed-head: 1d02690b2f6afef9e4c73bff055a63a7517f6c30
verdict: approve

## Reasons

The one reason in the previous rejection of `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2` (`9951ec0`), does not merge into main, is dealt with. The branch is that tip plus one merge of `main` (`1d02690`). The earlier note that the merged tree missed the layout precision test no longer holds: all 179 tests pass.

## Checked

- Rules: every commit authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer or co-author line, no em or en dashes in added lines, no secrets, node_modules or stray files.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` passes, `vite build --config vite.demo.config.ts` succeeds.
- `git merge-tree --write-tree origin/main` against `1f897efc346706b83bd8d8622e79aa5acdb64e5f`: merges cleanly.
- `git diff-tree --cc 1d02690`: the merge only resolves add/add conflicts by keeping both sides (SHRDLU and ImageNet then Theano in `frontier.ts`; Mach and seL4 beside Inferno in `operating-systems.ts`; both blocks in `creators.ts` and `wiki.ts`). No other content changed in the merge.
- Whole diff against `main` read again: 14 nodes, their titles and creators, the inbox move and three reports.
- Facts, against Wikipedia opened today: `mach` 1985, Carnegie Mellon, replacement for the BSD kernel, basis of GNU Hurd and XNU (Mach (kernel)); `shrdlu` MIT 1968 to 1970, Micro Planner and Lisp on a PDP-6 (SHRDLU); `imagenet` first shown as a poster at CVPR 2009, challenge yearly from 2010 (ImageNet). All correct.
- Note: this branch and `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-25-2` both add a child under the Beowulf Cluster in `frontier.ts`, so whichever merges second will conflict with `main`, as the fixer's report says.
