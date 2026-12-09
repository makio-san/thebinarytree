branch: agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05
reviewed-head: 7f48d8a5b7663eb15939d0efee7bf19f82b7c02c
verdict: reject

## Reason

Does not merge into main. The content was approved on 2026-12-09 (morning run) for this same tip and is not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05` against origin/main 66641c09a7b58ed7489f1d5661ccabef85440e81: exit 1.
- Conflicting file: `src/data/wiki.ts`.

## Fix

Merge main into the branch, keep both sides' entries in `wiki.ts`, check no key repeats, and send it back.
