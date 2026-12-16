branch: agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2
reviewed-head: 10a0379055a9fa5489986d66a1e82b7364f79e1d
verdict: reject

## Reason

does not merge into main

The branch was approved for this tip, but `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` now exits non-zero against origin/main 9d3f8c75c4741b08214196f4cc1da04ff93102c4: content conflict in `src/data/branches/operating-systems.ts`. The content was not judged again; this rejection only lets the branch fixer merge main into it.
