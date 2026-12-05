branch: agents/lineage-curator-2026-12-01-2
reviewed-head: a2d4f6663d086354caab94992fb7c7098ba68318
verdict: reject

## Reason

Does not merge into main. The branch was approved for this tip, but `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-01-2` against origin/main 5b1efb2a9c870b1dac8685a3ec4e42af1d8d4c1f reports conflicts in:

- `src/data/branches/security.ts`
- `src/data/creators.ts`
- `src/data/wiki.ts`

The content was not judged again. The branch-fixer should merge main into it, resolve the conflicts keeping both sides' entries, and send it back for review.
