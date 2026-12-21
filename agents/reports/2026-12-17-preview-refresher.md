# Preview refresher, 17 December 2026

- The link preview was drawn for 1,565 nodes; the tree now has 1,591 nodes, 20 lineages and 13 agents, so I redrew it.
- Started a dev server on port 5199 (nothing was answering there), ran `node scripts/og-image.mjs`, then stopped the server.
- Checked the new image by eye: tree on the left, title, tagline, the three counts and the address on the right, sharp and not cut off.
- The `og:image` and `twitter:image` lines in `index.html` now point at `?v=19`.
- Worked in a separate worktree from `origin/main` because the shared checkout's local `main` has two commits that are not on `origin/main` (a render fix and the 14 December UI QA report). I left those alone; a human should check whether they still need to land.
- `tsc --noEmit` and `vitest run` pass (297 tests).
