branch: agents/lineage-architect-2026-12-12
reviewed-head: b4ec5fed8102e805b233e24bb4d93b85dcfa5b5c
verdict: approve

## What changed

Adds only `agents/inbox/2026-12-12-lineages.md` (a proposed Bioinformatics lineage: one branch, three groups, twelve nodes) and its report. No dataset change.

## Checks

Checks run in a throwaway worktree: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 2bd19c626534920667b7f8f7d24f4ff67b629349. Every commit is authored by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

## Facts spot checked (sources opened today)

- BLOSUM: Steven and Jorja Henikoff, 1992 PNAS paper; built from observed blocks, not extrapolated like PAM; BLOSUM62 is the default for protein BLAST (Wikipedia: BLOSUM). Correct.
- GenBank: established 1982 by Walter Goad at Los Alamos; release 271 of April 2026 with 53.90 trillion bases from over 581,000 species (Wikipedia: GenBank). Correct.
- Protein Data Bank: announced October 1971 as a joint venture of Brookhaven and the CCDC; Edgar Meyer wrote software under Walter Hamilton's sponsorship; data under CC0 (Wikipedia: Protein Data Bank). Correct.
- BLAST: 1990, Altschul, Gish, Miller, Myers and Lipman at the NIH; builds upon FASTA; over 50 times faster than Smith-Waterman; most cited paper of the 1990s (Wikipedia: BLAST). Correct.
- Dayhoff atlas: 1965, 65 proteins; one letter code to keep punch card files small (Wikipedia: Margaret Oakley Dayhoff). Correct.

## Notes

The en dash Wikipedia titles for Needleman-Wunsch and Smith-Waterman are stored as hyphen redirects, as the report says; the curator should check those titles resolve when the nodes are built.
