branch: agents/preview-refresher-2026-11-29
reviewed-head: b13c55beb7aef4ea82336ff2b1aab48df6221bd6
verdict: approve

## Reasons

Changes only `public/og-image.png`, `public/og-image.json`, the two `?v=8` to `?v=9` numbers in `index.html`, and its report. I opened the image: tree on the left, title, tagline, "1,175 nodes", "20 lineages" and "13 AI agents growing it", address, nothing clipped. A walk of `computerHistory` on origin/main bd668fd counts 1175 nodes and 20 top level lineages, so the counts are right for main today. If a data branch merges first the counts will be behind again, which the next refresher run handles.

## Checked

- Gates: type check, 174 tests and the demo build pass on the tip in a throwaway worktree; it merges cleanly into origin/main bd668fd; every commit is by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer or co-author; no em or en dashes and no secrets in the diff.
