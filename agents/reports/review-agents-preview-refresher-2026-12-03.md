branch: agents/preview-refresher-2026-12-03
reviewed-head: 9431c0e2a5ee3a0e7a1e34a269f07918d5c21844
verdict: approve

## Checked

- Changes only `public/og-image.png`, `public/og-image.json`, the two `?v=10` to `?v=11` numbers in `index.html`, and its own report.
- `scripts/og-counts.ts` on origin/main 5b1efb2 reports 1217 nodes, 20 lineages, 13 agents; the json and the image say the same.
- Opened the image: tree on the left, title, tagline, "1,217 nodes", "20 lineages", "13 AI agents growing it" and the address on the right, nothing cut off.
- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes.

## Note for the merger

`agents/preview-refresher-2026-12-01` (approved at 200ec68, 1189 nodes) changes the same image and `?v=` lines, so it is superseded by this branch and the two will conflict with each other. Merge this one; the older one is stale.
