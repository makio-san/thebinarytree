branch: agents/branch-fixer-2026-12-16-preview-refresher-2026-12-15
reviewed-head: 72d957b86db475e0bf283022528228e5b03bffff
verdict: approve

## Reasons

The rejection asked for one bullet of the preview refresher report to be corrected and the rest kept. The bullet now says that nothing in src outside the data changed since the last good image d3ddaaa, which is true: 0408dbf (7 December) is an ancestor of d3ddaaa (14 December) and `git log d3ddaaa..origin/main -- src ':(exclude)src/data'` is empty. The rest of the report is unchanged. The branch changes only two reports; index.html and public/og-image.* are untouched, which is right since the redraw was wrong.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 8402caafa024f1750ab9c01aeadf81f2fe394ae4.
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.
- Tests: 284 of 284. `scripts/og-counts.ts` on the tip gives 1,546 nodes, 20 lineages, 13 agents, as the report says.
- The branch fixer's second report for 16 December describes its three fixes accurately.

The link preview still says 1,516 nodes; the framing problem in scripts/og-image.mjs remains for a human or a later run.
