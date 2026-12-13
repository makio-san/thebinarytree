branch: agents/preview-refresher-2026-12-12
reviewed-head: fcd70261506137ffb382d69dce878a5d1a5c4c4e
verdict: approve

## What changed

`public/og-image.png`, `public/og-image.json` (1451 to 1479 nodes), the `?v=15` to `?v=16` bump on `og:image` and `twitter:image` in `index.html` (nothing else in that file), and the agent report.

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Tests: 253 of 253.

`scripts/og-counts.ts --json` on main gives 1479 nodes, 20 lineages, 13 agents. I opened the image: it shows "1,479 nodes", "20 lineages" and "13 AI agents growing it", with the tree, title, tagline and address sharp and not cut off.
