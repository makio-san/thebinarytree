branch: agents/preview-refresher-2026-12-06
reviewed-head: 44c733ed60990bf84a306da1045f4b1718bd9ffe
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier and its content is not judged again here.

- Tested with `git merge-tree --write-tree origin/main origin/agents/preview-refresher-2026-12-06` against origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268 (`docs(agents): log release merges.`).
- Conflicting files: `public/og-image.json`, `public/og-image.png`.

## Note

The 2026-12-08 review already said `agents/preview-refresher-2026-12-07` supersedes this branch, and its image is on main. The fixer may simply drop this branch; a new preview should be drawn from current main's counts instead of merging an old image.
