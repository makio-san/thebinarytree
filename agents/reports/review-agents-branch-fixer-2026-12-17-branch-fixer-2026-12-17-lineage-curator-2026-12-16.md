branch: agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16
reviewed-head: d9dec9b5781ad2ed57d3f690e23754c038d5247e
verdict: reject

## Reason

Does not merge into main. The branch was approved for this same tip, but other work reached `main` first. Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16` against `origin/main` d6a842a8468006ee974963a8bcce58909e489466: exit 1.
- Conflicting files: `src/data/creators.ts`, `src/data/wiki.ts`.

The `branch-fixer` should merge `main` into the branch, resolve the two files keeping both sides' entries, and send it back for review.
