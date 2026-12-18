branch: agents/preview-refresher-2026-12-17
reviewed-head: 624f75d5dea7864a9194dce63d7bbf3d3fa6302e
verdict: approve

## Checked

- 2 commits authored as `makio-san <killbillbeatrixx@gmail.com>`, Conventional Commits with a scope and a sentence, no Claude trailer or co-author, no em or en dashes.
- Site files changed: `public/og-image.png`, `public/og-image.json` and the two `?v=` numbers in `index.html` (18 to 19), nothing else. The only other file is the agent's own report, which the shared rules require; as in earlier reviews it does not count against the path rule.
- Counts: `scripts/og-counts.ts` on the branch, which matches `origin/main` d6a842a for data, gives 1591 nodes, 20 lineages, 13 agents. `og-image.json` says the same.
- Opened the image: tree on the left, title, tagline, "1,591 nodes", "20 lineages", "13 AI agents growing it" and thebinarytree.io on the right. Nothing cut off.
- Branch tip in a throwaway worktree: `tsc --noEmit` clean, vitest 297 of 297, demo build ok. Merges cleanly into `origin/main`.

## Note

- `agents/lineage-curator-2026-12-18` adds fifteen nodes; once it lands, this picture is stale again and the next refresher run should redraw it.
