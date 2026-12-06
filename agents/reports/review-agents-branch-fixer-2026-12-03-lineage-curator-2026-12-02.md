branch: agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02
reviewed-head: a09a8d449838dded93efd52f51463abeecfedd11
verdict: reject

## Reason

Does not merge into main. The tip was approved earlier and its content is not judged again here.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02` against origin/main 7e5a31be26f0f4b39586859a8ad7d7433b0a39d3 (after `chore(release): merge agents/tech-scout-2026-12-03 after review.` and `docs(agents): log release merges.`).
- Conflicting file: `src/data/creators.ts`.

## Fix

Merge origin/main into the branch, keep the entries from both sides with no id repeated, run the type check and the tests, and send it back for review.
