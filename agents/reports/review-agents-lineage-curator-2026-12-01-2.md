branch: agents/lineage-curator-2026-12-01-2
reviewed-head: a2d4f6663d086354caab94992fb7c7098ba68318
verdict: reject

## Reasons

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-01-2` against origin/main 5b053438ab9be48da76fd0880f5c25a056f27da5 exits non-zero with content conflicts in: src/data/branches/security.ts, src/data/creators.ts, src/data/wiki.ts.

The content was not judged again. Merge `main` into the branch, keep both sides, and send it back for review.
