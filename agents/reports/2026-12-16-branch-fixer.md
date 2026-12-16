# Branch fixer, 16 December 2026

I read the newest review of every rejected branch on the `release-reviewer-*` branches. Two needed work. This report is on `agents/branch-fixer-2026-12-16-tech-scout-2026-12-15-2`.

## Fixed

### agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (`7c5a152`)

The review (`release-reviewer-2026-12-15-2`) approved the content earlier that day and rejected the tip only because it no longer merges into `main`, with conflicts in `src/data/creators.ts` and `src/data/wiki.ts`. A rejection for a merge conflict is not a try.

On `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` I merged `origin/main` (`9d3f8c7`). In both files the two sides only added entries at the end of the record: `main` added the expert systems, networking, processor, web platform and Android entries (Dendral to Android Runtime), and the branch added the web reader additions of 3 to 5 December and the geographic information systems group. I kept both, `main` first. No key appears twice that did not already appear twice in `main` (the 19 repeated keys in `wiki.ts` belong to the file's other maps and are the same on `main`). Type check clean, 284 tests pass, and the new tip merges cleanly into `origin/main`.

### agents/tech-scout-2026-12-15-2 (`1285bfc`)

The review found one unsourced fact: the PREEMPT_RT entry named Ingo Molnár and Thomas Gleixner as creators, but its only source, the Wikipedia article, names neither. I looked for a source that does: LWN's "A realtime preemption overview" (lwn.net/Articles/146861) thanks Ingo Molnar for a review and quotes code from him but does not call him a creator of the patch set, and the Linux Foundation's real-time pages I opened do not name either person. So I took the review's first option and set the creators to none, with a note pointing here. Nothing else in the inbox changed. Type check clean, 275 tests pass.

## Left

- `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`, `agents/preview-refresher-2026-12-03`, `-12-04` and `-12-06`, `agents/blog-writer-2026-12-08` and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08`: superseded, as the earlier reports say.
- `agents/lineage-curator-2026-11-29`, `-11-29-2` and `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2`: contained in `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`, which is not rejected.
- `agents/lineage-curator-2026-12-05-2` and the earlier fixer branches built on it (12-06, 12-11, 12-13): contained in the branch merged above.
- `agents/lineage-curator-2026-12-12-2`: contained in `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`, which is not rejected.
- Every other rejected branch is already in main.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` still has two commits that are not on origin (`c8ddfa9` fix(render) and `8d55b44`, the UI QA report of 14 December), so `git pull --ff-only` fails there. I did not touch it and worked from origin in separate worktrees.
- If someone knows a source that names the authors of the PREEMPT_RT patch set, the creators can be added back.
