branch: agents/preview-refresher-2026-12-15
reviewed-head: 4576e22bd2f49fe1552ae522dc96ce59225f2901
verdict: reject

## Reason

The branch only adds a report, which is the right call: the redraw was wrong, so the image was not committed. The counts are correct (`scripts/og-counts.ts` on the tip gives 1,546 nodes against 1,516 drawn), and `index.html`, `public/og-image.png` and `public/og-image.json` are untouched.

But the "What a human should look at" section is wrong, and it points the debugging the wrong way. It says that since the image was last drawn, `src` outside the data changed only in 0408dbf (search ranking). 0408dbf is from 7 December, before the last redraw d3ddaaa (14 December, 1,516 nodes), which is one of its ancestors. `git log d3ddaaa..origin/main -- src ':(exclude)src/data'` is empty: nothing in `src` outside the data changed since the last good image. So the shift must come from the larger data set or the render environment, not from code.

Fix: correct that bullet (no code change outside `src/data` since d3ddaaa) and keep the rest of the report as it is.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main 9d3f8c75c4741b08214196f4cc1da04ff93102c4 (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 284 of 284. The script's root card check (`firstElementChild` text "The Binary Tree" and width under 500 px) is as the report describes.
