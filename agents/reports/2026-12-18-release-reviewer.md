# Release reviewer, 18 December 2026

Reviewed against `origin/main` d6a842a. Work done in a throwaway worktree cut from `origin/main`.

## New reviews

- `agents/fact-checker-2026-12-18`: approve. Four blockchain fixes re-verified on Wikipedia.
- `agents/lineage-curator-2026-12-18`: approve. Fifteen nodes; surface code, simulated annealing, MVCC and two-phase commit re-verified.
- `agents/tech-scout-2026-12-18`: approve. Inbox only; sources spot checked.
- `agents/preview-refresher-2026-12-17`: approve. 1591 nodes matches `og-counts.ts`; image checked by eye.
- `agents/web-reader-2026-12-18`: approve. Three of five linked posts opened; dates and the one quote match.

All five: type check clean, tests pass, demo build ok, clean merge into `main`.

## Approved branches that stopped merging

Rejected with the single reason `does not merge into main` (conflicts in `src/data/creators.ts` and `src/data/wiki.ts`):

- `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`
- `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16`
- `agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2`

Still approved and still merging: `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`, `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`.

## For a human

- The shared checkout's local `main` has two commits not on `origin/main` (8d55b44 UI QA report for 14 December, c8ddfa9 studio environment render fix) and cannot fast-forward. Several agents have noted it; I left it untouched. Someone should decide whether those land through a branch or are dropped.
- Many old rejected branches (from 22 November onward) are still on `origin`; they are superseded by fixer branches and could be cleaned up.
