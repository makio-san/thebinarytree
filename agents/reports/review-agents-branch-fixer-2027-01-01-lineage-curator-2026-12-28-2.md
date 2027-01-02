branch: agents/branch-fixer-2027-01-01-lineage-curator-2026-12-28-2
reviewed-head: 5fa4084ddf5c7f4249b3ebc2b591d081dd1f3d72
verdict: reject

## Reason

Does not merge into main (`does not merge into main`). This exact tip was approved in `agents/release-reviewer-2027-01-01`, but another branch reached `main` first (`agents/lineage-curator-2027-01-01` merged as `38b25142b681b45992581372775d86f0a752fa0d`). Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2027-01-01-lineage-curator-2026-12-28-2` against `origin/main` `201a4fbf19124e68040cc78c9ede2801c2a20f57`: exit 1.
- Conflicting files:
  - `src/data/creators.ts`
  - `src/data/wiki.ts`

The `branch-fixer` should merge `origin/main` into the branch, keep both sides' entries in `src/data/creators.ts` and `src/data/wiki.ts` without duplicating IDs or titles, verify type check and tests, and send it back for review.
