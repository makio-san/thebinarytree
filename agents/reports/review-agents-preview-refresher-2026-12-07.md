branch: agents/preview-refresher-2026-12-07
reviewed-head: c007e5b5c3824eb3f99597c0bc4aab411e02bc17
verdict: approve

## Checked

- Changes only `public/og-image.png`, `public/og-image.json`, the `og:image` and `twitter:image` `?v=11` to `?v=12` lines in `index.html`, and its own report.
- `scripts/og-counts.ts`: on the tip "1238 nodes, 20 lineages, 13 agents ... up to date"; on origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2 the current count is the same 1238 and the drawn image still says 1217, so a redraw is due.
- Opened the image: tree on the left, title, tagline, "1,238 nodes", "20 lineages", "13 AI agents growing it" and thebinarytree.io on the right, sharp, nothing cut off.
- In a throwaway worktree at the tip: `tsc --noEmit` clean, `vitest run` 221 of 221, `npm run build:demo` succeeds. `git merge-tree --write-tree origin/main` is clean against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. All commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.

## Note for the merger

This supersedes `agents/preview-refresher-2026-12-06` (approved, 1226 nodes, also `?v=12`). Merge this one and drop the 2026-12-06 branch; merging both would conflict on `index.html` and the image.
