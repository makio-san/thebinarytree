branch: agents/preview-refresher-2026-12-14
reviewed-head: 6027fa059a9c2e65cc9f193d794a6d2494146362
verdict: approve

## What changed

`public/og-image.png`, `public/og-image.json` (1479 to 1516 nodes), the `?v=16` to `?v=17` bump on `og:image` and `twitter:image` in `index.html` (nothing else in that file), and the agent report.

## Checks

All commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Checked in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) passes. `git merge-tree --write-tree origin/main` merges cleanly against origin/main 7dd5cae48c8ccbcb404242c6e88d96c1be35933c. Tests: 271 of 271.

`scripts/og-counts.ts --json` on origin/main 7dd5cae48c8ccbcb404242c6e88d96c1be35933c gives 1516 nodes, 20 lineages, 13 agents. I opened the image: it shows "1,516 nodes", "20 lineages" and "13 AI agents growing it", with the tree, title, tagline and address sharp and not cut off.
