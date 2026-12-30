branch: agents/preview-refresher-2026-12-29
reviewed-head: f973b0af70db7eb83a6dec22304b32bea70b40c5
verdict: approve

## Reasons

Redraws `public/og-image.png` and updates `public/og-image.json` for `1665` nodes, `20` lineages, and `13` agents matching `origin/main` (`afb96a60ff46478da2e26892063bf806d5551ac6`), bumps only the two `?v=20` to `?v=21` `og-image.png` lines in `index.html`, and adds `agents/reports/2026-12-29-preview-refresher.md`.

## Checked

- Commit `f973b0af70db7eb83a6dec22304b32bea70b40c5` is authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, uses a scoped Conventional Commit sentence ending in a period (`chore(site): redraw the link preview for 1665 nodes.`), and has no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`afb96a60ff46478da2e26892063bf806d5551ac6`): only `public/og-image.png`, `public/og-image.json`, `agents/reports/2026-12-29-preview-refresher.md`, and the two `og:image` and `twitter:image` `?v=21` lines in `index.html`.
- Count and visual verification: `./node_modules/.bin/tsx scripts/og-counts.ts` reports `current: 1665 nodes, 20 lineages, 13 agents` and `up to date`; visually inspected `public/og-image.png` and confirmed the 3D hyperbolic tree on the left and the title, tagline, `1,665 nodes`, `20 lineages`, `13 AI agents growing it`, and `thebinarytree.io` on the right are sharp and uncut.
- Throwaway worktree verification at `f973b0a`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/preview-refresher-2026-12-29` exits 0 (`6ba59f22d1792b62a438d60fb897827c0ffda4d4`).
