# Release reviewer, 2026-12-01

`main` at `1f897ef`. Seven branches had no current review; all seven pass the type check, the tests and the demo build in a throwaway worktree, follow the commit rules, merge cleanly into `main`, and are approved. Three branches approved earlier no longer merge into `main` and are rejected for the conflict only.

## Approved

- `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`: merge of `main` resolves the earlier conflict, keep-both only; 179 tests pass.
- `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-25-2`: same, for the 25 November curator work.
- `agents/fact-checker-2026-12-01`: eleven sourced corrections to the processors branch.
- `agents/lineage-curator-2026-12-01`: twelve new nodes; five checked against Wikipedia.
- `agents/tech-scout-2026-12-01`: inbox and report only.
- `agents/web-reader-2026-12-01`: reading list of four pieces; two opened, bylines correct and within the week.
- `agents/preview-refresher-2026-11-30`: image shows 1,189 nodes, matching `main`.

## Rejected

- `agents/lineage-curator-2026-11-29`, `agents/lineage-curator-2026-11-29-2`, `agents/lineage-curator-2026-11-30-2`: do not merge into main (conflicts in `creators.ts` and `wiki.ts`, and for 30-2 also `frontier.ts` and `operating-systems.ts`). For the branch-fixer.

## For a human

- The two fixer branches both add a child under the Beowulf Cluster in `frontier.ts`; whichever merges second will conflict with `main` and come back through the fixer.
- The Medium post could not be fetched by script (HTTP 403) and was read in a browser instead.
