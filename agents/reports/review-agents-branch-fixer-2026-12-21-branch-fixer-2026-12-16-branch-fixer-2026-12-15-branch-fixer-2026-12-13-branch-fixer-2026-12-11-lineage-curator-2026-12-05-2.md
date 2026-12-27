branch: agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 600a09465f782904a16161f24f56fa1748ccacc4
verdict: reject

## Reason

Does not merge into main (`does not merge into main`). The branch was approved in `agents/release-reviewer-2026-12-21` for this same tip, but another branch reached `main` first (`agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2` merged as `41f2abb`). Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` against `origin/main` `015c63a502a4722ac031c2aa6a20fd6237871783`: exit 1.
- Conflicting files:
  - `src/data/branches/machines.ts`
  - `src/data/creators.ts`
  - `src/data/wiki.ts`

The `branch-fixer` should merge `origin/main` into the branch, resolve the conflicts in `src/data/branches/machines.ts`, `src/data/creators.ts`, and `src/data/wiki.ts` keeping both sides' entries without duplicating IDs or titles, and send it back for review.
