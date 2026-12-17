branch: agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2
reviewed-head: 2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff
verdict: approve

## Reasons

The only rejection of 4f12a94 (release-reviewer-2026-12-17) was that it no longer merged into `main` because of `operating-systems.ts`. 2783259 merges origin/main 3faf767 and resolves it by keeping both sides (`uclinux` from the branch, `wine` and `asahi-linux` from `main`). It now merges cleanly.

## What I checked

- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No secrets, stray files or node_modules; the em and en dash test passes.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 3faf767c1f9067b777512d72cb8a36fd5d60d2f3.
- Tests: 293 of 293 on the tip, and 293 of 293 plus a clean type check on the merge result with origin/main.
- The branch's own changes against `main` are line for line the same as those of the approved tip 4f12a94 (sorted added and removed lines of both diffs compared, no difference). The only removed line against `main` is the lineage count in `facts`, which the approved bioinformatics lineage changes. No node from `main` is lost.
- Content was approved earlier for 4f12a94 and was not re-judged beyond that comparison.
