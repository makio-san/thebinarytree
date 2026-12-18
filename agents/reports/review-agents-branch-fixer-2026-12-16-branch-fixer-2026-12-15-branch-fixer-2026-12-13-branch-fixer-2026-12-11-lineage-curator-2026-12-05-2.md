branch: agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 3eed951d823a0a663b9daeffaa1170abda117540
verdict: reject

## Reason

Does not merge into main. The branch was approved for this same tip, but other work reached `main` first. Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` against `origin/main` d6a842a8468006ee974963a8bcce58909e489466: exit 1.
- Conflicting files: `src/data/creators.ts`, `src/data/wiki.ts`.

The `branch-fixer` should merge `main` into the branch, resolve the two files keeping both sides' entries, and send it back for review.
