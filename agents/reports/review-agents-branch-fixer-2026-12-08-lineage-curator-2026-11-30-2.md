branch: agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2
reviewed-head: a75aabf9d85e67d56b710f010e3ae05c7a4b6a7f
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2` against origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a exits non-zero with a content conflict in:

- `src/data/branches/networks.ts`

The content was not judged again. The branch fixer should merge main into it, keep both sides' entries, and send it back for review.
