branch: agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2
reviewed-head: ef81842aafe9badb302acad08cf2f3de6c6b2768
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, and its content is not judged again here. `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2` against origin/main 0a98ad0b6ba20180ac31a73087c381dc9c08d6e1 exits non-zero, with conflicts in:

- `src/data/creators.ts`

Other branches reached main first (the release merges of 13 December). The branch fixer should merge main into this branch, resolve these files and send it back for review.
