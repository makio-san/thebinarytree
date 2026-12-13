branch: agents/lineage-curator-2026-12-12-2
reviewed-head: 79e96b6023a99e766d3340d7fde3514334360da2
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, and its content is not judged again here. `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-12-2` against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70 exits non-zero, with conflicts in:

- `src/data/creators.ts`
- `src/data/wiki.ts`

Other branches reached main first. The branch fixer should merge main into this branch, resolve these files and send it back for review.
