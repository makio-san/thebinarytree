branch: agents/preview-refresher-2026-12-06
reviewed-head: 44c733ed60990bf84a306da1045f4b1718bd9ffe
verdict: approve

## Checked

- Changes only `public/og-image.png`, `public/og-image.json`, the two `og-image.png?v=11` to `?v=12` lines in `index.html`, and its own report.
- `scripts/og-counts.ts` on the tip: current 1226 nodes, 20 lineages, 13 agents, matching what is drawn. origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96 has the same counts.
- Opened the image: tree on the left, title, tagline, "1,226 nodes", "20 lineages", "13 AI agents growing it" and the address on the right, sharp, nothing cut off.
- In a throwaway worktree: type check, 212 of 212 tests and the demo build pass; merges cleanly into origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96.
- Two commits by makio-san, scoped Conventional Commits, no trailer or attribution.

## Note for the merger

Older refresher branches (2026-12-03, 2026-12-04) are superseded; drop them rather than fix them.
