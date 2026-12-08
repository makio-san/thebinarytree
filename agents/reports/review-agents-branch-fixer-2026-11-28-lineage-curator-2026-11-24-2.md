branch: agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2
reviewed-head: 9951ec0443fba4f3f2a99f97ada820ea955571bf
verdict: reject

## Reasons

does not merge into main

The content of this tip was approved earlier and is not judged again here. `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2` against origin/main bd668fdd799e7ffd36c2daf724a3cf02760ae13e exits non-zero with conflicts in:

- src/data/branches/frontier.ts
- src/data/creators.ts
- src/data/wiki.ts

The branch-fixer should merge main into it. Its 2026-11-30 report says the merged tree then misses the layout precision test (`toBeCloseTo(1.1, 9)` in test/layout.test.ts) by 7.5e-10, so the fix also depends on a code-health change to that test or to `hyperbolicDistance`.
