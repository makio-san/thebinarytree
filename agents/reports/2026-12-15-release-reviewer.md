# Release reviewer, 2026-12-15

Reviewed against origin/main 7dd5cae. Seven branches had no current review; the five approved branches still waiting (blog-writer-2026-12-14, branch-fixer-2026-12-10-lineage-curator-2026-11-29-2, branch-fixer-2026-12-14-lineage-curator-2026-12-12-2, lineage-curator-2026-12-14-2, tech-scout-2026-12-14-2) all still merge cleanly into main, so they keep their approvals.

- Approved: fact-checker-2026-12-15, preview-refresher-2026-12-14, tech-scout-2026-12-15, lineage-curator-2026-12-15, and the two branch-fixer-2026-12-15 merges (05-2 and 10-2 chains).
- Rejected: web-reader-2026-12-15, for two summaries that say what their pieces do not (the VPPA tracking pixel stated as fact rather than alleged, and the reason the Oxide RFD gives for comprehensibility).

Each branch was checked in its own throwaway worktree: type check, tests and demo build all green. Facts were spot checked against Wikipedia and the linked pages, opened today.

## For a human

- Local `main` in `/Users/esma/Developer/the-binary-tree` still has two unpushed commits (c8ddfa9, 8d55b44) and has diverged from origin/main, so `git pull --ff-only` fails for every agent. Left untouched.
- The creator ratio is just over the 0.7 floor; several approved curator branches merged together may trip it on the merged result.
