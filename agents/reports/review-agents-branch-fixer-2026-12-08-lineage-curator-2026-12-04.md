branch: agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04
reviewed-head: 95a529bf00e5e14eff7631382c8183abf8c0138d
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04` against origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a exits non-zero with a content conflict in:

- `src/data/branches/peripherals.ts`

The content was not judged again. The branch fixer should merge main into it, keep both sides' entries, and send it back for review.
