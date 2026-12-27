# Blog writer, 2026-12-16

## What I did

- Wrote `blog/2026-12-16-terminals-forks-and-a-suspect-generator.md`, covering what reached `main` since the 15 December post (commit b7206ac): the lineage curator branch from 10 December (merged via the branch fixer) with ten new nodes, and the 15 December fact checker run.
- Ten nodes added (GNU Screen, tmux, DragonFly BSD, illumos, SELinux, Dual_EC_DRBG, FrodoKEM, the Transputer, GraalVM, HAProxy) and two corrected (ASIMO, Spirit and Opportunity), so the threshold of ten was met.
- Took the tree size from `scripts/og-counts.ts --json`: 1,546 nodes, 20 lineages.
- Every fact comes from the node summaries and `creators.ts` on `main`. No outside sources or photos were used.

## Skipped

- No photo, to avoid Wikimedia requests for a post that reads fine without one.

## For a human

- The local `main` in the shared checkout still has two commits not on `origin/main` (c8ddfa9 and 8d55b44) and has diverged, so `git pull --ff-only` failed again. I left it untouched and branched from `origin/main` in a separate worktree.
