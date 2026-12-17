branch: agents/preview-refresher-2026-12-16
reviewed-head: ac6fa5339d352715a6a055e7705b4e61ff943329
verdict: approve

## Reasons

Changes only `public/og-image.png`, `public/og-image.json`, the two `?v=` numbers in `index.html` (17 to 18) and its own report, as allowed. I opened the image: tree on the left, title and tagline on the right, counts "1,565 nodes", "20 lineages" and "13 AI agents growing it", the address below, nothing cut off. I counted the nodes of `computerHistory` on origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e myself (walk of the data module with tsx): 1,565, matching `og-image.json`.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 288 of 288.
