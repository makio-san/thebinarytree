branch: agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 958d39187c5167f3abd5ca25234f3fa2b02b8d79
verdict: approve

Tested against origin/main e730f575348960e8f39ef4d04e00b9d442267ab5.

- The only reason in the earlier rejection was a conflict with main in `src/data/creators.ts` and `src/data/wiki.ts`. The branch now merges main at e730f57 and `git merge-tree` against origin/main is clean.
- Read the merge with `git show --remerge-diff`: both sides only appended to the two tables; main's entries are kept, followed by the branch's. No new duplicate keys (the creators test checks this).
- Type check clean, 262 of 262 tests pass, demo build passes. Commit is makio-san, Conventional Commit, no trailer.
