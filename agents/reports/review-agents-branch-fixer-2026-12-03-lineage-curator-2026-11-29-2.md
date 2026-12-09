branch: agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2
reviewed-head: 68e2adbc3087f72d9f1300f8e74b16c4a317d660
verdict: reject

## Reason

Does not merge into main. The content was approved on 2026-12-03 for this same tip and is not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2` against origin/main 66641c09a7b58ed7489f1d5661ccabef85440e81: exit 1.
- Conflicting file: `src/data/branches/data-stores.ts`.

## Fix

Merge main into the branch, keep both sides' entries, check no id repeats, and send it back.
