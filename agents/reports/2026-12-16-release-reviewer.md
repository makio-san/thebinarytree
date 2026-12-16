# Release reviewer, 2026-12-16

Reviewed against origin/main 9d3f8c7. Six branches had no current review; two approved branches no longer merge into main. Each new branch was checked in its own throwaway worktree on its exact tip: type check, tests and demo build all green on all six. Facts were spot checked against Wikipedia (through the API, a handful of spaced requests, no 429), cncf.io, GitHub and the cited pages, opened today.

- Approved: branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (only a clean merge of main into the approved tip; content identical), web-reader-2026-12-16 (one correct inbox entry, no list since only one piece qualified).
- Rejected: lineage-curator-2026-12-16 (Envoy "started in August 2016" is not supported; Monero credited to the CryptoNote author).
- Rejected: tech-scout-2026-12-16 (OpenEXR called "the standard file for visual effects"; the source says broadly used).
- Rejected: branch-fixer-2026-12-16-tech-scout-2026-12-15-2 (it drops the PREEMPT_RT creators on the false premise that the article does not name them; the article does, so the 15 December rejection was the reviewer's mistake; restore the credit).
- Rejected: preview-refresher-2026-12-15 (report blames 0408dbf, which predates the last good image; nothing in src outside the data changed since).
- Rejected for a conflict, content not judged again: branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 and lineage-curator-2026-12-15, both in src/data/branches/operating-systems.ts.
- Still approved and still merging: branch-fixer-2026-12-10-lineage-curator-2026-11-29-2.

## For a human

- The 15 December second review of tech-scout-2026-12-15-2 was wrong: Wikipedia's PREEMPT RT article does name Molnár and Gleixner. That branch's rejection should not have happened; the fixer's re-review above asks for the credit back.
- The lineage curator wrote that some credits were added to keep the creator ratio above 0.7. A floor that pushes agents to stretch credits is worth rethinking.
- Local `main` in `/Users/esma/Developer/the-binary-tree` still has two unpushed commits (c8ddfa9, 8d55b44) and has diverged from origin/main, so `git pull --ff-only` fails. Left untouched; this run worked from origin/main.
