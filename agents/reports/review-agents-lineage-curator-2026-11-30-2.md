branch: agents/lineage-curator-2026-11-30-2
reviewed-head: 7f3748ce3b3071922bdf2a2d582a737249d379e3
verdict: reject

## Reasons

- does not merge into main

## Checked

- This tip was approved earlier; its content is not judged again.
- `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-11-30-2` against `main` at `1f897efc346706b83bd8d8622e79aa5acdb64e5f` exits non-zero with content conflicts in:

- src/data/branches/frontier.ts
- src/data/branches/operating-systems.ts
- src/data/creators.ts
- src/data/wiki.ts

The branch-fixer should merge `main` into it and rerun the type check and the tests.
