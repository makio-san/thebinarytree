# Release reviewer, 21 December 2026

Reviewed against `origin/main` `cc09df9e6997d36080e7298300058f5415a2fee9`. All branch checks, type checks, tests, and demo builds ran in a throwaway worktree cut from `origin/main` and removed afterwards.

## New reviews

- `agents/ui-qa-2026-12-21` (`e2779cb1b57ea97faed7f4094175363e7d479b9a`): approve. Renders `PMREMGenerator` studio environment at cube size 128 so blur 0.06 uses 15 samples instead of clipping at 30. Verified against installed `three` source; 15 files (304 tests) pass.
- `agents/tech-scout-2026-12-18-2` (`69f9eae372ffd0701d1ad9115599aa0bb395606f`): approve. Inbox-only run with 15 classic candidates, all 10 parent IDs present, no duplicates on `origin/main`, 10 entries spot-checked on Wikipedia and Crossref.
- `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a09465f782904a16161f24f56fa1748ccacc4`): approve. Clean merge of `origin/main` `cc09df9`; all original rejection items remain resolved; 4 GIS/mapping nodes spot-checked.
- `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2` (`f11f2e410343589651a4dd9d737ba20742293719`): approve. Clean merge of `origin/main` `cc09df9`; Envoy, Monero, and OpenEXR fixes intact; 9 nodes spot-checked.

All four pass `tsc --noEmit`, `vitest run`, `build:demo`, and merge cleanly into `origin/main`.

## Approved branch that stopped merging

- `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`95617c334511ef617fac9181c0d59294cd203a1f`): reject with single reason `does not merge into main` (conflict in `src/data/branches/operating-systems.ts` against `origin/main` `cc09df9e6997d36080e7298300058f5415a2fee9`).

Still approved and merging cleanly into `origin/main`: `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`).

## For a human

- The two newly approved `branch-fixer-2026-12-21-*` branches conflict with each other in `machines.ts`, `creators.ts`, and `wiki.ts`, so the merger will land one and the second will need another merge of `main`.
- After `agents/ui-qa-2026-12-21` deploys, glance at node highlights to confirm the softer environment blur looks right.
