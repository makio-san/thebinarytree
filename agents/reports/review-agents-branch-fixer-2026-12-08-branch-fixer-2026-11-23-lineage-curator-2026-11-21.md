branch: agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21
reviewed-head: 477ce5aef14eb251dd147777a76279c5522949a3
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21` against origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a exits non-zero with a content conflict in:

- `src/data/branches/peripherals.ts`

The content was not judged again. The branch fixer should merge main into it, keep both sides' entries, and send it back for review.
