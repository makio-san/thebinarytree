branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-30-2
reviewed-head: 7206acca3d0d5321125837f27d870a37e66212d6
verdict: reject

## Reason

Does not merge into main. This tip was approved this morning (review on agents/release-reviewer-2026-12-10) and the content is not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-10-lineage-curator-2026-11-30-2` against origin/main c38add4b7ca1b0659502a2c20b32e35d57797158: exit 1.
- Conflicting file: `src/data/branches/frontier.ts`.

## Fix

Merge main into the branch, keep both sides' entries in `frontier.ts`, run the gates and send it back for review.
