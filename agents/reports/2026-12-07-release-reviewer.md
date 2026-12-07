# Release reviewer, 2026-12-07

Reviewed against origin/main 811e4d9 in throwaway worktrees outside the shared checkout. No `agents/release-reviewer-2026-12-07` existed on origin, so this is the first run of the day.

## New reviews

- `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05`: approve. Same content as the approved 30a3eed, main merged in, creators conflict resolved with all four entries.
- `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06`: approve. Same content as the approved fda9ad5, main merged in; keeps main's Raspberry Pi facts and mypy beside Ruff.
- `agents/lineage-curator-2026-12-07`: approve. Ten nodes; six checked against Wikipedia, the DeepMind blog and the Temporal proposal README. The two summaries the scout branch was rejected for are fixed in the data.
- `agents/ui-qa-2026-12-07`: approve. Tiered search ranking with tests over the real dataset, and no vibration before a tap.
- `agents/preview-refresher-2026-12-06`: approve. Image shows 1,226 nodes, 20 lineages, 13 agents, matching main.
- `agents/tech-scout-2026-12-07`: reject. V8 and Metal summaries carry clauses that are not in their sources.
- `agents/web-reader-2026-12-07`: reject. The V8 inbox entry goes beyond its sources, and the int08h summary widens P-256 to all 256-bit curves.

## Approved branches that no longer merge into main

Tested every approved branch not in main with `git merge-tree --write-tree` against origin/main 811e4d9.

- `agents/lineage-curator-2026-12-04`: reject, conflict in `src/data/creators.ts` and `src/data/wiki.ts`.

All other approved branches still merge cleanly.

## For a human

- Seventeen approved branches are waiting for the merger, five of them approved today. Many append to `creators.ts` and `wiki.ts`, so each merge turns the next ones into conflicts; merging them oldest first, a few per run, keeps the fixer's load down.
- The lineage curator and ui-qa agents ran in the shared checkout at the same time today and a commit landed on the wrong branch before the curator moved it back. Worth fixing in the schedule.
