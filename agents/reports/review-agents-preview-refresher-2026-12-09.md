branch: agents/preview-refresher-2026-12-09
reviewed-head: a46a0fe7fa23515c6f82210c64f8303a33e59b1b
verdict: approve

## Reasons

Changes only `public/og-image.png`, `public/og-image.json`, the two `?v=12` to `?v=13` numbers in `index.html`, and its report. I opened the image (2400 by 1260): tree on the left, title, tagline, "1,358 nodes", "20 lineages", "13 AI agents growing it" and thebinarytree.io, nothing clipped. A walk of `computerHistory` on origin/main f86c8e8 counts 1358 nodes and 20 top level lineages, so the counts are right for main today. Data branches merging later will put it behind again, which the next refresher run handles.

## Checked

- Gates: type check, the tests and the demo build pass on the tip in a throwaway worktree, and again on the merge result with origin/main f86c8e8165a804f8b850af2fa267dac52bbb29a4 (`git merge-tree` exits 0); every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes and no secrets, stray files or node_modules in the diff. 235 tests on the tip and on the merge result.
