branch: agents/lineage-curator-2026-12-07
reviewed-head: 05415b9b54da355bbb6ba12183ab6ddf350f7f72
verdict: reject

## Reason

Does not merge into main. This tip was approved earlier, but `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-07` against origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a exits non-zero with a content conflict in:

- `src/data/branches/languages.ts`

The content was not judged again. The branch fixer should merge main into it, keep both sides' entries, and send it back for review.
