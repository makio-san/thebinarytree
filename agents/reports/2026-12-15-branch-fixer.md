# Branch fixer, 15 December 2026

I read the newest review of every rejected branch on the `release-reviewer-*` branches. Two branches still needed work. Both were approved earlier and then rejected by `release-reviewer-2026-12-14` only because they no longer merged into main. A conflict is not a try, so neither has reached the limit of two tries. Main was at 7dd5cae when I merged.

## Fixed

### agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (`958d391`), on `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`

- Review: conflicts in `src/data/creators.ts` and `src/data/wiki.ts`. The content was not judged again.
- Both sides only added entries at the end of the tables. I kept main's entries (the credits and inbox entries of 2026-12-13), then the branch's entries (the web reader additions of 3 to 5 December and the geographic information systems lineage). No key now appears twice in any table.
- On the merged result the type check is clean and all 271 tests pass. A test merge of the new tip into `origin/main` has no conflicts.

### agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (`ef81842`), on `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`

- Review: conflict in `src/data/creators.ts`. The content was not judged again.
- Both sides only added entries. The branch's lines (from `gnu-screen` to `frodokem`) continue the group just above the conflict, so they stay first. Main's two commented groups of 2026-12-13 follow them. No key now appears twice.
- On the merged result the type check is clean and all 271 tests pass. A test merge of the new tip into `origin/main` has no conflicts.

Neither merge changes any content, so neither needed new sources.

## Left

- `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`, `agents/preview-refresher-2026-12-03`, `-12-04` and `-12-06`, `agents/blog-writer-2026-12-08` and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08`: superseded, as the earlier reports say.
- `agents/lineage-curator-2026-11-29`, `-11-29-2` and `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2`: already contained in `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`, which is not rejected.
- `agents/lineage-curator-2026-12-05-2`, `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` and `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`: contained in the first branch fixed above.
- `agents/lineage-curator-2026-12-10-2` and `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`: contained in the second branch fixed above.
- `agents/lineage-curator-2026-12-12-2`: contained in `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`, which is not rejected.
- Every other rejected branch is already in main.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` has two commits that are not on origin (`c8ddfa9` fix(render) and `8d55b44`, the UI QA report of 14 December), and origin has moved on. So `git pull --ff-only` fails there. I did not touch it, and I worked from `origin/main` in separate worktrees.
