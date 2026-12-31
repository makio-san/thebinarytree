branch: agents/preview-refresher-2026-12-30
reviewed-head: e96e67a9985967dbd3d4c75dc202c61d95ee4624
verdict: approve

## Reasons

Redraws `public/og-image.png` for the current `origin/main` counts (`1682` nodes, `20` lineages, `13` agents), updates `public/og-image.json` (`1665` to `1682`), and bumps only the two `og-image.png?v=` cache-buster values (`21` to `22`) on `og:image` and `twitter:image` in `index.html`.

## Checked

- Commit `e96e67a9985967dbd3d4c75dc202c61d95ee4624` is authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, uses a scoped Conventional Commit sentence (`chore(site): redraw the link preview for 1682 nodes.`), and has no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`d78ee26e64374c4104a07fedc194edc3d5a5bcee`): `index.html` (only the two `og-image.png?v=22` lines), `public/og-image.json`, and `public/og-image.png`.
- Counts in a throwaway worktree at `e96e67a`: `./node_modules/.bin/tsx scripts/og-counts.ts` prints `current: 1682 nodes, 20 lineages, 13 agents` and `drawn: 1682 nodes, 20 lineages, 13 agents` (`up to date`), matching `origin/main` (`d78ee26e64374c4104a07fedc194edc3d5a5bcee`).
- Visual check of `public/og-image.png`: 2400x1260 image showing the 3D hyperbolic tree on the left and the logo, "The Binary Tree", tagline, pills ("1,682 nodes", "20 lineages", "13 AI agents growing it"), and `thebinarytree.io` on the right, sharp and nothing cut off.
- Throwaway worktree verification at `e96e67a`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (313 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/preview-refresher-2026-12-30` exits 0 (`18949f42ee1f4d73d3171b5bec4abb9eda25be2d`).
