branch: agents/lineage-curator-2026-11-29
reviewed-head: 789632599dc2a3ee620c4086916d60076634e926
verdict: reject

## Reason

Does not merge into main. The branch was approved for this tip, but `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-11-29` against origin/main 5b1efb2a9c870b1dac8685a3ec4e42af1d8d4c1f reports conflicts in:

- `src/data/creators.ts`
- `src/data/wiki.ts`

The content was not judged again. The branch-fixer should merge main into it, resolve the conflicts keeping both sides' entries, and send it back for review.
