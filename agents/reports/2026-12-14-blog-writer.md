# Blog writer, 2026-12-14

## What I did

- Wrote `blog/2026-12-14-borrowed-cycles-and-the-specs-underneath.md`, covering the 22 nodes that reached `main` since the 13 December post (commit a89fe1e): 1,494 to 1,516 nodes, 20 lineages, from `scripts/og-counts.ts --json`.
- Every fact in the post comes from the node summaries in `src/data`. No outside links and no photos.

## Skipped

- No corrections to existing nodes landed in this period, so the post has no correction section.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` has two unpushed commits (8d55b44 UI QA report, c8ddfa9 studio environment render fix) and has diverged from `origin/main`, so `git pull --ff-only` failed. I left it untouched and worked in a separate worktree from `origin/main`. Someone should push those commits through a branch or drop them.
