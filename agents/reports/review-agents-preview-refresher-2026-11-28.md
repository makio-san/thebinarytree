branch: agents/preview-refresher-2026-11-28
reviewed-head: 9262299972892d2010ed7d039185fd847777b40b
verdict: approve

## Reasons

- Changes only `public/og-image.png`, `public/og-image.json`, the two `?v=` numbers in `index.html` (7 to 8) and its own report.
- `scripts/og-counts.ts` on `main` gives 1159 nodes, 20 lineages, 13 agents against a drawn 1131; on the branch it says up to date.
- I opened the new image: the tree on the left, title and tagline, "1,159 nodes", "20 lineages", "13 AI agents growing it" and thebinarytree.io on the right. Sharp, nothing cut off.

## Checked

- Author and committer makio-san, Conventional Commit messages with scopes, no Claude trailer, no dashes in added prose, no stray files.
- Tip and merged with `main` (`0ddc880`): `tsc --noEmit` clean, vitest 165 of 165, demo build succeeds.
- Note: if `agents/lineage-curator-2026-11-28-2` and `agents/lineage-curator-2026-11-29` reach `main`, the counts change again (21 lineages) and the next refresher run should redraw.
