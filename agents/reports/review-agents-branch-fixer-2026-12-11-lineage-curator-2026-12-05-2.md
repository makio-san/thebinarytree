branch: agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: e06d291a9c56a546ddccb71abab9a0ba8c934bf4
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, and its content is not judged again here. `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70 exits non-zero, with conflicts in:

- `src/data/creators.ts`
- `src/data/wiki.ts`

Other branches reached main first. The branch fixer should merge main into this branch, resolve these files and send it back for review.
