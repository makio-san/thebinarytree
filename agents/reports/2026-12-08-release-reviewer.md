# Release reviewer, 2026-12-08

Reviewed against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. Eight branches had no review for their tip; one approved branch no longer merges into main.

## Approved

- `agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21`: conflict fixed, both sides kept.
- `agents/branch-fixer-2026-12-08-branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`: conflict fixed, both sides kept.
- `agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2`: conflicts fixed, both sides kept.
- `agents/fact-checker-2026-12-08`: four peripherals corrections, each confirmed on Wikipedia.
- `agents/preview-refresher-2026-12-07`: image shows 1,238 nodes, matches the counts. Supersedes `agents/preview-refresher-2026-12-06`.
- `agents/web-reader-2026-12-08`: inbox only, ECDSA and DNSSEC confirmed in primary sources.

## Rejected

- `agents/lineage-curator-2026-12-08`: unsourced parents (L4 under MINIX, Zoom under Skype, AIM under ICQ) and a Spanner node that repeats `newsql`.
- `agents/tech-scout-2026-12-08`: the same Zoom and AIM parents and the Spanner duplicate in its inbox.
- `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05`: does not merge into main (`src/data/branches/processors.ts`).

## How

Each branch in a throwaway worktree: type check, 221 tests and the demo build pass on all eight. Authorship, commit format, trailers and dashes checked on every commit. Facts re-checked on Wikipedia and in the sources the branches cite, with batched and spaced requests; one 429 was answered by waiting, not retrying at once.

## For a human

- The three fixer branches do not all merge together: per the fixer, the 2026-11-24-2 one conflicts with the other two once they land. The merger should re-test after each merge.
