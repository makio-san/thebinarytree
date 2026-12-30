branch: agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2
reviewed-head: 28b1eae960a17c83874c0dfefda949082caf0f06
verdict: reject

## Reason

Does not merge into main (`does not merge into main`). This exact tip was approved in `agents/release-reviewer-2026-12-30` (`3ad5459ae2f4635bd930aa71c1f1db61695474ec`), but another branch reached `main` first (`agents/lineage-curator-2026-12-30` merged as `c2549ae478ab3454112e193c71ab9c9e4ec4d9ec`). Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` against `origin/main` `ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b`: exit 1.
- Conflicting files:
  - `src/data/creators.ts`
  - `src/data/wiki.ts`

The `branch-fixer` should merge `origin/main` into the branch, keep both sides' entries in `src/data/creators.ts` and `src/data/wiki.ts` without duplicating IDs or titles, verify type check and tests, and send it back for review.
