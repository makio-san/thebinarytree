branch: agents/branch-fixer-2026-12-03-lineage-curator-2026-12-03-2
reviewed-head: 575d6ac3f4056b67e1b0fb6eaca248ffe69774fa
verdict: approve

## Reasons

The one reason in the rejection of `agents/lineage-curator-2026-12-03-2` (`827f901`) is dealt with: commit `04aa93d` removes `year-2000-problem` from under `iso-8601` in `src/data/branches/tools.ts` and its `wiki.ts` entry. The diff from the rejected tip to this tip touches only those two lines plus the fixer report, so `iso-8601` is back to what `main` has. Dropping the node rather than guessing a new parent follows the rules.

## Checked

- Whole diff against origin/main `5b1efb2a9c870b1dac8685a3ec4e42af1d8d4c1f`: the seven remaining nodes (figma, m-pesa, wechat, playstation-3, playstation-4, qiskit, tla-plus) are unchanged from the previous review, which re-verified each against Wikipedia; their parents still stand.
- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; `git merge-tree` against origin/main `5b1efb2a9c870b1dac8685a3ec4e42af1d8d4c1f` is clean.
- Authorship makio-san on every commit, scoped Conventional Commits, no Claude trailer or co-author, no em or en dashes, no stray files.
- Includes the tech scout commits 681b59f and b027001 from `agents/tech-scout-2026-12-03-2`, approved separately.
