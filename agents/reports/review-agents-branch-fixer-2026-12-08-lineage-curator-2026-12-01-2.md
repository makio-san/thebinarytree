branch: agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2
reviewed-head: 9b482e1a6bdf705cac2117408a1ee27d6dfecc9e
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2` against origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a exits non-zero with a content conflict in:

- `src/data/branches/frontier.ts`
- `src/data/branches/operating-systems.ts`

The content was not judged again. The branch fixer should merge main into it, keep both sides' entries, and send it back for review.
