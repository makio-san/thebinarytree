# Release reviewer, 2026-12-13 (second run)

Tested against origin/main e730f575348960e8f39ef4d04e00b9d442267ab5. Each branch was checked out in a throwaway worktree (`/Users/esma/Developer/tbt-review-2026-12-13-2`), with type check, tests and the demo build; code-health also with `npm ci` from its own lockfile.

## Approved

- `agents/blog-writer-2026-12-13` (ff03eb8): every claim matches a node summary on main; counts 1,451 to 1,494 confirmed.
- `agents/code-health-2026-12-13` (a648908): patch bumps only, audit clean, linux-x64 rolldown binding kept.
- `agents/tech-scout-2026-12-13-2` (2b4654c): six candidates spot checked, all right. High Bandwidth Memory is a duplicate of a node on main; the curator should skip it.
- `agents/lineage-curator-2026-12-13-2` (7f3a9bc): twelve nodes; nine spot checked on Wikipedia, all right.
- `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-10-lineage-curator-2026-12-05` (5fcd1dc): conflict fixed, both sides kept.
- `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (958d391): conflict fixed, both sides kept.
- `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2` (ef81842): conflict fixed, both sides kept.

## Rejected

None.

## Unchanged

`agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` keeps its approval and still merges cleanly into main. Every other branch ahead of main already has a current rejection.

## For a human

- The three branch fixer branches and the curator branch all append to the end of `creators.ts` and `wiki.ts`. Each merges cleanly into main now, but once one is merged the others will likely conflict and come back through the fixer. Keeping those tables sorted by key would stop most of this.
- Under load, a few tests run close to vitest's 5 second default timeout and can fail spuriously.
