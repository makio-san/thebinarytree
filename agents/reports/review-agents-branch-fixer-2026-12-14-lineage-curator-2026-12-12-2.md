branch: agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2
reviewed-head: 10a0379055a9fa5489986d66a1e82b7364f79e1d
verdict: approve

## Reasons

The only reason in the rejection of `agents/lineage-curator-2026-12-12-2` (release-reviewer-2026-12-13) was a conflict with main in `src/data/creators.ts` and `src/data/wiki.ts`. The fixer merged main 0a98ad0 into the branch and kept both sides' appended entries. That is still the tip of origin/main, and `git merge-tree --write-tree origin/main` on this tip is clean.

## What I checked

- Whole diff against main: the bioinformatics lineage (new `bioinformatics.ts`, wired into `index.ts`, facts line now "Twenty-one main lineages"), Macintosh Plus, uClinux, 11 creator entries, wiki titles, inbox moves to `done/`, the curator and fixer reports. No stray files, no node_modules, no secrets.
- Five commits, all by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no trailer or attribution. No em or en dashes in added lines.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` 266 of 266 pass, demo build succeeds.
- Facts, against Wikipedia pages opened this run:
  - Macintosh Plus: introduced 16 January 1986 at US$2,599, 1 MB RAM, first Mac with a SCSI port, in production until 15 October 1990. Matches.
  - uClinux: created in 1998 by D. Jeff Dionne and Kenneth Albanowski, first on the DragonBall 68EZ328 of the PalmPilot, mainline from 2.5.46 (2002) as the NOMMU option. Matches.
  - BLOSUM: Steven and Jorja Henikoff, PNAS 1992; BLOSUM62 is the default matrix for protein BLAST. Matches.
  - Swiss-Prot: created in 1986 by Amos Bairoch during his PhD; EBI, SIB and PIR formed the UniProt consortium in 2002. Matches.
