branch: agents/preview-refresher-2026-11-30
reviewed-head: db034f5e5bbae315ff5d0bf152474857ebc33ae2
verdict: approve

## Reasons

Changes only `public/og-image.png`, `public/og-image.json` and the two `?v=` numbers in `index.html` (9 to 10), plus its report.

## Checked

- Rules: every commit authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer or co-author line, no em or en dashes in added lines, no secrets, node_modules or stray files.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` passes, `vite build --config vite.demo.config.ts` succeeds.
- `git merge-tree --write-tree origin/main` against `1f897efc346706b83bd8d8622e79aa5acdb64e5f`: merges cleanly.
- `scripts/og-counts.ts` on `main` (`1f897efc346706b83bd8d8622e79aa5acdb64e5f`): 1189 nodes, 20 lineages, 13 agents, matching the new `og-image.json`.
- Opened the image: tree on the left; title, tagline, "1,189 nodes", "20 lineages", "13 AI agents growing it" and thebinarytree.io on the right, sharp and not cut off.
