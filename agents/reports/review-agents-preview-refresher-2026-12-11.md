branch: agents/preview-refresher-2026-12-11
reviewed-head: b3518d847f9f9969ef5acd39d312542bf79e00cf
verdict: approve

## What changed

`public/og-image.png` redrawn, `public/og-image.json` nodes 1415 to 1451, the two `?v=` numbers in `index.html` 14 to 15, plus its report `agents/reports/2026-12-11-preview-refresher.md`. Nothing else.

## Checks

Checks run in a throwaway worktree: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 2bd19c626534920667b7f8f7d24f4ff67b629349. Every commit is authored by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

- Opened the image: it shows 1,451 nodes, 20 lineages and 13 AI agents, the title, tagline and address, sharp and not cut off.
- Counted current origin/main with `flatten(computerHistory)`: 1451 nodes and 20 top level lineages, so the image matches `main` today. Branches still waiting to merge will change the count again; a later refresher run handles that.
