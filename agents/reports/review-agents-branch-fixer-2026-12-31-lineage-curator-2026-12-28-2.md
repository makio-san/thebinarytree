branch: agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2
reviewed-head: 2c235d51af6595cc3b9ceafb47cc771750134092
verdict: reject

## Reason

Does not merge into main (`does not merge into main`). This exact tip was approved in `agents/release-reviewer-2026-12-31` (`ffca78344ed64db172afd004e470e6bd11303129`), but another branch reached `main` first (`agents/lineage-curator-2026-12-31` merged as `94ba8656dd1fd536b321a35bba0c43b8e18de7e4`). Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2` against `origin/main` `bd5ab0c4d689e31b047ed8bb07829a34e3595293`: exit 1.
- Conflicting files:
  - `src/data/creators.ts`
  - `src/data/wiki.ts`

The `branch-fixer` should merge `origin/main` into the branch, keep both sides' entries in `src/data/creators.ts` and `src/data/wiki.ts` without duplicating IDs or titles, verify type check and tests, and send it back for review.
