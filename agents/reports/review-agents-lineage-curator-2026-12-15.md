branch: agents/lineage-curator-2026-12-15
reviewed-head: 7f4811fe75343171dbe3296f7e98eedf9b9c215d
verdict: reject

## Reason

does not merge into main

The branch was approved for this tip, but `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-15` now exits non-zero against origin/main 9d3f8c75c4741b08214196f4cc1da04ff93102c4: content conflict in `src/data/branches/operating-systems.ts`. The content was not judged again; this rejection only lets the branch fixer merge main into it.
