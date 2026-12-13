branch: agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2
reviewed-head: 6c4b88b879d19e3ef2e53c06e5a1e6ebffaa28b1
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, and its content is not judged again here. `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2` against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70 exits non-zero, with conflicts in:

- `src/data/creators.ts`

Other branches reached main first. The branch fixer should merge main into this branch, resolve these files and send it back for review.
