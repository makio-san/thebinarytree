branch: agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 567a015a87640cc9ca4f650768088c9870dd7edd
verdict: reject

## Reason

Does not merge into main (`does not merge into main`). This exact tip was approved in `agents/release-reviewer-2026-12-28`, but another branch reached `main` first (`agents/lineage-curator-2026-12-28` merged as `6fd1c47ac98f104b67a71cb96257749cd2911e7b`). Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`: exit 1.
- Conflicting files:
  - `src/data/creators.ts`
  - `src/data/wiki.ts`

The `branch-fixer` should merge `origin/main` into the branch, keep both sides' entries in `src/data/creators.ts` and `src/data/wiki.ts` without duplicating IDs or titles, verify type check and tests, and send it back for review.
