branch: agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2
reviewed-head: 4f12a9454d4209f397f3d6cc5edf60a06b6c19ef
verdict: reject

## Reason

Does not merge into main. The branch was approved for this tip, but another branch has since reached `main`, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` now exits non-zero against origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e.

Conflicting file:

- `src/data/branches/operating-systems.ts` (content conflict)

`src/data/creators.ts` and `src/data/wiki.ts` merge automatically. The content was not judged again; the earlier approval of this tip stands for the content. Fix: merge `main` into the branch, resolve the conflict, and keep both sides' nodes.
