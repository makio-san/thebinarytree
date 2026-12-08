branch: agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05
reviewed-head: d3ec35a0779125f8917282e8d0238dafcaf5adc0
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05` against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2 exits non-zero with a content conflict in:

- `src/data/branches/processors.ts`

The content was not judged again. The branch fixer should merge main into it, keep both sides' entries, and send it back for review.
