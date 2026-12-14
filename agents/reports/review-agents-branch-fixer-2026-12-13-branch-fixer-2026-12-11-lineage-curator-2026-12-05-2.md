branch: agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 958d39187c5167f3abd5ca25234f3fa2b02b8d79
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, and its content is not judged again here. `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` against origin/main 0a98ad0b6ba20180ac31a73087c381dc9c08d6e1 exits non-zero, with conflicts in:

- `src/data/creators.ts`
- `src/data/wiki.ts`

Other branches reached main first (the release merges of 13 December). The branch fixer should merge main into this branch, resolve these files and send it back for review.
