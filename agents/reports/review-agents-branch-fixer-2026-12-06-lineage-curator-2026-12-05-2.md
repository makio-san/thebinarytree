branch: agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2
reviewed-head: fc3257fa261759ee6dce3035465de2fa4b2e251f
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` against origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a exits non-zero with a content conflict in:

- `src/data/wiki.ts`

The content was not judged again. The branch fixer should merge main into it, keep both sides' entries, and send it back for review.
