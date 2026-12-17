branch: agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2
reviewed-head: 7f4916ff7f2be4f988962a9afb4dbac9cbba1236
verdict: approve

## Reasons

Both reasons in the rejection of c8c9c3c (release-reviewer-2026-12-16-2) are dealt with, by merging the fixed `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16` (approved above):

1. Envoy: the summary in `web-platform.ts` now reads "built at Lyft by Matt Klein to move the company off a monolith, and open sourced in 2016", with no unsourced August 2016 start.
2. Monero: the credit to Nicolas van Saberhagen is gone; the conflict in `creators.ts` keeps every other credit from both sides and the `siri` credit approved on 17 December.

The corrected OpenEXR entry is carried into `agents/inbox/done/2026-12-16.md`. `git diff c8c9c3c 7f4916f` is exactly those three changes plus the fixer report. The seventeen new nodes passed review on 16 December and are unchanged. This branch contains the branch above whole, so whichever merges second is a smaller merge.

## What I checked

- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No secrets, stray files or node_modules; the em and en dash test passes.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 3faf767c1f9067b777512d72cb8a36fd5d60d2f3.
- Tests: 284 of 284 on the tip, and 293 of 293 plus a clean type check on the merge result with origin/main. On the merge result `agents/inbox/2026-12-16.md` is moved to `done/` with no second copy left open.
- On the merge result the only removed lines against `main` are `{ origin: ... }` option objects that gain `children`; nothing on `main` is lost.
- Note for a human: the creator ratio is 1027 of 1465 (0.701), just over the test's 0.7 floor; the next curator run that adds uncredited nodes will hit it.
