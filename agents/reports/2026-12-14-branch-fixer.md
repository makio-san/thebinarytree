# Branch fixer, 14 December 2026

I read the newest review of every rejected branch on the `release-reviewer-*` branches. Only one branch still needed work: `agents/lineage-curator-2026-12-12-2`, which the 13 December report left for this run because of the limit of three branches per run. I fixed it here. Main was at 0a98ad0 when I merged.

## Fixed

### agents/lineage-curator-2026-12-12-2 (`79e96b6`), on `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`

- Review (`release-reviewer-2026-12-13`): rejected only because the branch no longer merged into main. There were conflicts in `src/data/creators.ts` and `src/data/wiki.ts`. The review did not judge the content again, since this tip was approved earlier.
- In both files, both sides only added entries at the end of the tables. I kept main's entries (the 2026-12-12 credits, the scout inbox entries of 2026-12-12 and the new Wikipedia titles) and then the branch's entries (uClinux, Macintosh Plus and the bioinformatics lineage). The merge adds no repeated keys. `wiki.ts` already had 19 repeated keys on main, in its separate maps, and still has the same 19.
- The inbox moves from both sides were combined cleanly. Each inbox file is either in the inbox or in `done`, never in both.
- On the merged result the type check is clean and all 266 tests pass. A test merge of the new tip into `origin/main` has no conflicts.
- I made no content changes, so this needed no sources.

## Left

- `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`, `agents/preview-refresher-2026-12-03`, `-12-04` and `-12-06`, `agents/blog-writer-2026-12-08` and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08`: superseded, as the earlier reports say. Newer work has replaced them.
- `agents/lineage-curator-2026-11-29`, `-11-29-2` and `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2`: already contained in the approved branch `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`.
- `agents/lineage-curator-2026-12-05-2`, `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` and `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`: already contained in the approved branch `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`.
- `agents/lineage-curator-2026-12-10-2` and `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`: already contained in the approved branch `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`.
- Every other rejected branch is already in main.

## For a human

Nothing new. The note from 13 December about the 70% creators coverage floor still applies. This merge stays above the floor: the creators coverage test passes.
