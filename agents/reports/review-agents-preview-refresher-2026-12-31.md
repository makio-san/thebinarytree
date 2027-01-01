branch: agents/preview-refresher-2026-12-31
reviewed-head: a888c629e4b0ca72b2c8926c73092c268a806a7f
verdict: approve

## Reasons

Redraws `public/og-image.png` for the current `origin/main` counts (`1702` nodes, `20` lineages, `13` agents), updates `public/og-image.json`, bumps only the two `og-image.png?v=23` lines in `index.html`, and adds `agents/reports/2026-12-31-preview-refresher.md`.

## Checked

- Single commit ahead of `origin/main` (`a888c629e4b0ca72b2c8926c73092c268a806a7f`) is authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, uses a scoped Conventional Commit sentence ending in a period, and has no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`3c73488da8a48f078522ea0bcad33c2543285be3`): only `public/og-image.png`, `public/og-image.json`, `agents/reports/2026-12-31-preview-refresher.md`, and the two `og:image` / `twitter:image` `?v=23` lines in `index.html`.
- Count and visual check: `./node_modules/.bin/tsx scripts/og-counts.ts` confirms `current: 1702 nodes, 20 lineages, 13 agents` matches `drawn: 1702 nodes, 20 lineages, 13 agents`. Opened `public/og-image.png` directly: the 3D hyperbolic tree with branch labels renders sharply on the left, and the logo mark, title, tagline, `1,702 nodes`, `20 lineages`, `13 AI agents growing it`, and `thebinarytree.io` render cleanly on the right without clipping.
- Throwaway worktree verification at `a888c62`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (318 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/preview-refresher-2026-12-31` exits 0 (`016b68c2dae7723942e0ab5cfd83ce1c282e0693`).
