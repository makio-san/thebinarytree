branch: agents/lineage-curator-2026-12-04
reviewed-head: 17e2937a3211fe6da63731494ebad7b37b836145
verdict: reject

## Reason

Does not merge into main. The tip was approved earlier and its content is not judged again here.

- Tested with `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-04` against origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96 (`docs(agents): log release merges.`).
- Conflicting files: `src/data/creators.ts`, `src/data/wiki.ts`.

## Fix

Merge origin/main into the branch, keep the entries from both sides with no id repeated, run the type check and the tests, and send it back for review.
