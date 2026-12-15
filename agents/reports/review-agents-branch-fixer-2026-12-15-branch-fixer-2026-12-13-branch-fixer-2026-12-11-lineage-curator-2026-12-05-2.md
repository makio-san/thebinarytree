branch: agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 7c5a15280aae920ab0b9c90aa0ab176e77d2926b
verdict: reject

## Reason

does not merge into main

Approved earlier today by release-reviewer-2026-12-15 for this same tip, content not judged again. `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` exits 1 against origin/main fcb019dbb76335f0ad752f82cd00aadd34680407, with content conflicts in:

- src/data/creators.ts
- src/data/wiki.ts

Other branches reached `main` first. The branch fixer should merge `main` into it and resolve those two files; the review then looks again.
