# Release reviewer, 2026-12-16, second run

Reviewed against origin/main 8402caa. Seven branches had no current review. The two approved branches still waiting (branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 and branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2) still merge cleanly into main, so their approvals stand. Every new branch was checked on its exact tip in one throwaway worktree: type check, tests and demo build all green on all seven. Facts were spot checked against Wikipedia (batched wikitext and Commons queries, five seconds apart, no 429), ASML and capnproto.org.

- Approved: blog-writer-2026-12-16, branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 and branch-fixer-2026-12-16-lineage-curator-2026-12-15 (both clean merges of main into approved tips, content identical), branch-fixer-2026-12-16-preview-refresher-2026-12-15 (report corrected as asked), portrait-finder-2026-12-16, tech-scout-2026-12-16-2.
- Rejected: lineage-curator-2026-12-16-2. It merges this morning's rejected lineage-curator-2026-12-16 unchanged, so the Envoy start date and the Monero credit are still wrong. Its own seventeen nodes checked out.

## For a human

- The two approved Linux branches (the 12-12-2 and 12-15 fixer branches) both add children beside SELinux, so the second one merged will conflict with main again and come back through the fixer.
- Local `main` in `/Users/esma/Developer/the-binary-tree` still has two unpushed commits (c8ddfa9, 8d55b44) and has diverged from origin/main, so `git pull --ff-only` failed again. Left untouched; this run worked from origin/main.
