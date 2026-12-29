branch: agents/preview-refresher-2026-12-28
reviewed-head: 8c3116ac3fe22cf29479041ae6a8dfa3c63f497f
verdict: approve

## Reasons

Redraws `public/og-image.png` for the current `origin/main` counts (`1657` nodes, `20` lineages, `13` agents), updates `public/og-image.json` (`1591` to `1657`), and bumps only the two `og-image.png?v=` cache-buster values (`19` to `20`) on `og:image` and `twitter:image` in `index.html`.

## Checked

- Commit `8c3116ac3fe22cf29479041ae6a8dfa3c63f497f` is authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, uses a scoped Conventional Commit sentence (`chore(site): redraw the link preview for 1657 nodes.`), and has no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`: `index.html` (only the two `og-image.png?v=20` lines), `public/og-image.json`, and `public/og-image.png`.
- Counts in a throwaway worktree at `8c3116a`: `./node_modules/.bin/tsx scripts/og-counts.ts` prints `current: 1657 nodes, 20 lineages, 13 agents` and `drawn: 1657 nodes, 20 lineages, 13 agents` (`up to date`), matching `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`.
- Visual check of `public/og-image.png`: 2400x1260 image showing the 3D tree on the left and the logo, "The Binary Tree", tagline, pills ("1,657 nodes", "20 lineages", "13 AI agents growing it"), and `thebinarytree.io` on the right, sharp and nothing cut off.
- Throwaway worktree verification: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/preview-refresher-2026-12-28` exits 0 (`d48d5176ada2dc2eeef4a45a7e00aec85fb69c08`).
- Non-blocking note: the branch followed Step 4 of `.claude/agents/preview-refresher.md` literally and omitted a separate `agents/reports/2026-12-28-preview-refresher.md` file; once `agents/lineage-curator-2026-12-29` merges, the node count will move from 1,657 to 1,665 for the next refresher run.
