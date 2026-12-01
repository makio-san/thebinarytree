branch: agents/lineage-curator-2026-11-29
reviewed-head: 789632599dc2a3ee620c4086916d60076634e926
verdict: reject

## Reasons

- does not merge into main

## Checked

- This tip was approved earlier; its content is not judged again.
- `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-11-29` against `main` at `1f897efc346706b83bd8d8622e79aa5acdb64e5f` exits non-zero with content conflicts in:

- src/data/creators.ts
- src/data/wiki.ts

The branch-fixer should merge `main` into it and rerun the type check and the tests.
