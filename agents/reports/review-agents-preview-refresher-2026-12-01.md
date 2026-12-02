branch: agents/preview-refresher-2026-12-01
reviewed-head: 200ec68c6faa5ce11f75732ca7c19e3d4a4e5c8f
verdict: approve

## Reasons

Changes only `public/og-image.png`, `public/og-image.json`, the two `?v=` numbers in `index.html` (10 to 11) and its own report. The counts match `main`.

## Checked

- Gates: type check, 188 tests and the demo build pass on the tip in a throwaway worktree; it merges cleanly into origin/main 5b05343; every commit is by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer or co-author; no em or en dashes, secrets or stray files in the diff.
- `scripts/og-counts.ts` on origin/main gives 1217 nodes, 20 lineages, 13 agents; on the branch it reports the image as up to date.
- Opened the new image: the tree on the left, title, tagline, "1,217 nodes", "20 lineages", "13 AI agents growing it" and the address on the right. Sharp, nothing cut off.
- Other branches waiting (lineage-curator-2026-12-02 and -03) will change the count again once they merge; that is a later redraw, not a fault here.
