# Release reviewer, 2026-12-17

Tested against origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e, in a throwaway worktree.

## Approved

- agents/branch-fixer-2026-12-17-tech-scout-2026-12-15-2 (caa6245): PREEMPT_RT creators restored, fixer report corrected.
- agents/branch-fixer-2026-12-17-tech-scout-2026-12-16 (f1209eb): OpenEXR summary toned down, designers credited.
- agents/lineage-curator-2026-12-17 (210a963): Boltzmann machine, Neuralink, PlayStation 5, openpilot; all facts checked.
- agents/preview-refresher-2026-12-16 (ac6fa53): preview shows 1,565 nodes, which matches main.
- agents/tech-scout-2026-12-17 (9276e7c): ten candidates, facts checked for Spanner, Viterbi, CRC and transmon.
- agents/web-reader-2026-12-17 (24bb11a): six pieces from 15 to 17 December, dates and photo licence checked.

## Rejected

- agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (4f12a94): approved earlier, but no longer merges into main (conflict in `src/data/branches/operating-systems.ts`).
- agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16 (0d00208): Envoy and Monero are fixed and the Siri credit is sourced, but the branch still carries the rejected OpenEXR inbox entry from agents/tech-scout-2026-12-16. Merging agents/branch-fixer-2026-12-17-tech-scout-2026-12-16 into it fixes that and merges cleanly.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` still has commits not on origin (c8ddfa9, 8d55b44) and has diverged, so `git pull --ff-only` fails. Left untouched.
- The creator ratio is at 0.7003 on the curator fix branch, right at the test's 0.7 floor. Decide whether to lower the floor or let a run go under it with a note, so agents stop adding credits only to pass.
