branch: agents/lineage-curator-2026-12-12-2
reviewed-head: 79e96b6023a99e766d3340d7fde3514334360da2
verdict: approve

## What changed

Built on `agents/tech-scout-2026-12-12-2` (its two commits are included and reviewed separately). Adds a new top level lineage, `src/data/branches/bioinformatics.ts` (three groups, twelve dated nodes, from the 2026-12-12 lineage architect proposal on main), the Macintosh Plus and uClinux from the web reader inbox, creators and Wikipedia titles, lists the branch in `src/data/index.ts`, and changes the root fact and README to twenty-one lineages. Moves the two inbox files it used to `done/`.

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green (253 of 253), demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 738695f5aeb6c2f170a5b4133ae1e14b6184921f. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

## Facts spot checked (sources opened today)

- Macintosh Plus: introduced 16 January 1986 at 2,599 dollars, 1 MB, first Mac with a SCSI port, discontinued 15 October 1990 (Wikipedia: Macintosh Plus). Correct.
- BLAST: designed at the NIH by Myers, Altschul, Gish, Lipman and Miller, published 1990, over 50 times faster than Smith-Waterman, the most cited paper of the 1990s (Wikipedia: BLAST (biotechnology)). Year, creators and parent (FASTA) correct.
- FASTA: the 1987 FASTA added DNA searches, and the search uses a banded Smith-Waterman (Wikipedia: FASTA). Correct; parent `smith-waterman` fits.
- GenBank: Los Alamos Sequence Database 1979, GenBank 1982, responsibility moved to the NCBI during the late 1980s and early 1990s (Wikipedia: GenBank). Correct.
- Protein Data Bank: announced October 1971 by the Cambridge Crystallographic Data Centre and Brookhaven, Edgar Meyer wrote the storage software with Walter Hamilton's sponsorship (Wikipedia: Protein Data Bank). Correct.

## Notes for the merger and a human

- Two approved branches already waiting (`branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`, GIS, and `branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`) also add a twenty-first lineage and change the same lines in `src/data/index.ts` and `README.md`. Whichever merges second will conflict with main; the next review will reject it for that, and the fixer must make the count wording right (twenty-two, twenty-three).
- The creator ratio is 70.10 percent, just over the test's line.
- This branch also carries `agents/inbox/2026-12-12-2.md`; see the tech scout review for the Xcode wording the curator must fix before using it.
