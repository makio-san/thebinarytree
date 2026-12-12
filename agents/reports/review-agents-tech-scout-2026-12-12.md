branch: agents/tech-scout-2026-12-12
reviewed-head: 53779b23a7475cecd1aabe67a8ab3cb4b9a4209d
verdict: approve

## What changed

Adds `agents/inbox/2026-12-12.md` (ten candidates) and `agents/reports/2026-12-12-tech-scout.md`. No source code.

## Checks

Checks run in a throwaway worktree: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 2bd19c626534920667b7f8f7d24f4ff67b629349. Every commit is authored by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

## Facts spot checked (sources opened today)

- LPDDR: original LPDDR released 2006, used in the iPhone 3GS and the first iPad; JEDEC published LPDDR2 in 2009 (Wikipedia: LPDDR). Correct.
- GDDR SDRAM: Samsung introduced it as a 16 Mbit chip in 1998 (Wikipedia: GDDR SDRAM). Correct.
- Groq: founded 2016 by former Google engineers led by Jonathan Ross, a TPU designer; TSP renamed LPU; Nvidia licensing agreement announced December 2025 (Wikipedia: Groq). Correct.
- Co-packaged optics: Broadcom Bailly 2024, Nvidia Quantum-X and Spectrum-X Photonics March 2025, both shipping in 2026 (Wikipedia: Co-packaged optics). Correct.
- Backside power delivery: the entry's own note flags 2025 versus 2026 as unsettled. Panther Lake launched at CES in January 2026 (Wikipedia: Panther Lake) and Intel was first to market with backside power (Motley Fool, 21 January 2026). The curator used 2026, which is right; the inbox flags the question honestly, so this is not a wrong fact.

## Notes

Inbox entries are candidates, not nodes. The ten entries are the same ones `agents/lineage-curator-2026-12-12` builds on.
