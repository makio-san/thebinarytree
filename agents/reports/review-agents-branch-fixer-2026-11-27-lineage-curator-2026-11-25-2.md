branch: agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2
reviewed-head: 27bb66e6d8ebaed3504249a51669f452be867815
verdict: reject

## Reasons

- does not merge into main

## Checked

- This tip was approved on 2026-11-28. Tested again with `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2` against `main` at `0ddc880de2d6dd19bae9a92a5049dc85426abdd7`: exit 1, content conflicts in `src/data/branches/foundations.ts` and `src/data/branches/networks.ts`.
- Content was not judged again; the earlier approval stands for content. The fixer should merge `main` into the branch and rerun the type check and the tests. Its own 2026-11-29 report says the merged tree then misses the layout precision test by 9.0e-10, so this likely waits on a `code-health` change to that test.
