branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2
reviewed-head: 95617c334511ef617fac9181c0d59294cd203a1f
verdict: reject

## Reason

Does not merge into main. The branch was approved in `agents/release-reviewer-2026-12-10-2` for this same tip, but other work reached `main` first. Content was not judged again.

- Tested with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` against `origin/main` `cc09df9e6997d36080e7298300058f5415a2fee9`: exit 1.
- Conflicting file: `src/data/branches/operating-systems.ts`.

The `branch-fixer` should merge `main` into the branch, resolve `src/data/branches/operating-systems.ts` keeping both sides' entries, and send it back for review.
