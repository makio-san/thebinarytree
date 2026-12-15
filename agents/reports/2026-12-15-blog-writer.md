# Blog writer, 2026-12-15

## What I did

- Wrote `blog/2026-12-15-plug-ins-wide-instructions-and-old-networks.md`, covering what reached `main` since the 14 December post (commit d8927f6): the two 14 December lineage curator runs, 20 new nodes and new creator credits for WebSocket, HTML5, Atom and Itanium.
- Took the tree size from `scripts/og-counts.ts --json`: 1,536 nodes, 20 lineages.
- Every fact in the post comes from the node summaries and `creators.ts` on `main`. No outside sources or photos were used.

## Skipped

- No photo, to avoid Wikimedia requests for a post that reads fine without one.
- MYCIN is not in the tree, so the post does not mention it beyond what the Dendral summary implies.

## For a human

- The local `main` in the shared checkout has two commits not on `origin/main` (c8ddfa9, a render fix, and 8d55b44, the 14 December UI QA report), and it has diverged from `origin/main`, so `git pull --ff-only` failed. I left local `main` untouched and branched from `origin/main`. Someone should push those two commits through a branch or drop them.
