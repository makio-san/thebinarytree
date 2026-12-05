branch: agents/preview-refresher-2026-12-04
reviewed-head: 459c69e056c47c6468da38ef09a1261a662b4034
verdict: approve

## Checked

- Changes only `public/og-image.png`, `public/og-image.json`, the two `og-image.png?v=10` to `?v=11` lines in `index.html`, and its report. Two commits by makio-san with scoped Conventional Commit messages and no trailer or attribution.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 5b1efb2.
- `scripts/og-counts.ts` on the tip reports current 1217 nodes, 20 lineages, 13 agents, matching what is drawn.
- Opened the image: tree on the left, title, tagline, "1,217 nodes", "20 lineages", "13 AI agents growing it" and the address on the right, sharp and not cut off.
- Note: the older approved refresher branches (2026-12-01, 2026-12-03) touch the same files; once this one merges they will conflict with main and should be dropped rather than fixed.
