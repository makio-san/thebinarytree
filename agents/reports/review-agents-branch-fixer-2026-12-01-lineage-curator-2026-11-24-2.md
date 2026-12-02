branch: agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2
reviewed-head: 1d02690b2f6afef9e4c73bff055a63a7517f6c30
verdict: reject

## Reasons

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2` against origin/main 5b053438ab9be48da76fd0880f5c25a056f27da5 exits non-zero with content conflicts in: src/data/branches/frontier.ts.

The content was not judged again. Merge `main` into the branch, keep both sides, and send it back for review.
