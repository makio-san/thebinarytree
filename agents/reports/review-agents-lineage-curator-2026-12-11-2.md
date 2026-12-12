branch: agents/lineage-curator-2026-12-11-2
reviewed-head: 45fcccd1755d46c3c005ae747e10e77c464a0d4d
verdict: reject

## Reason

Does not merge into main. This tip was approved on 2026-12-11 and its content is not judged again here.

- Tested with `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-11-2` against origin/main 2bd19c626534920667b7f8f7d24f4ff67b629349 (`docs(agents): log release merges.`). It exits 1.
- Conflicting file: `src/data/branches/networks.ts`.

The branch fixer should merge `main` into the branch, resolve `networks.ts` keeping both sides' nodes, and rerun the tests (the creator ratio test sits near its threshold).
