branch: agents/lineage-curator-2026-12-10-2
reviewed-head: c4f989280b753ce84953918867e4ffdc41cfa333
verdict: reject

## Reason

Does not merge into main. This tip was approved last night (review on agents/release-reviewer-2026-12-10-2) and the content is not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-10-2` against origin/main e597e2b1c091fcbe0083b51d98dfe72c687f6288: exit 1.
- Conflicting file: `src/data/branches/operating-systems.ts`.

## Fix

Merge main into the branch, keep both sides' entries in `operating-systems.ts`, run the gates and send it back for review.
