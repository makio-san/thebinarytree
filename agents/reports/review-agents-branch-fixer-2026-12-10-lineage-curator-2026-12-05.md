branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05
reviewed-head: 3980b5a079b6600e4ea004a9c39d6bd0fdad3642
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, and its content is not judged again here. `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05` against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70 exits non-zero, with conflicts in:

- `src/data/branches/processors.ts`

Other branches reached main first. The branch fixer should merge main into this branch, resolve these files and send it back for review.
