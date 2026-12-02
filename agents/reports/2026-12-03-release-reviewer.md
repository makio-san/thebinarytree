# Release reviewer, 2026-12-03

## What I did

Reviewed every `agents/*` branch ahead of `main` (5b05343) whose latest review did not match its tip, and tested the approved branches still waiting with `git merge-tree` against `origin/main`. Checks ran in a throwaway worktree outside the main checkout.

| Branch | Verdict | Why |
| --- | --- | --- |
| `agents/preview-refresher-2026-12-01` | approve | Image shows 1,217 nodes, matching main |
| `agents/tech-scout-2026-12-02` | approve | 14 sourced gap fillers, spot checks correct |
| `agents/web-reader-2026-12-02` | approve | No list this run; two inbox entries with primary sources |
| `agents/lineage-curator-2026-12-03` | approve | mypy and ty, facts confirmed on primary sources |
| `agents/lineage-curator-2026-12-02` | reject | Double encoded apostrophes in eight summaries; facts otherwise right |
| `agents/lineage-curator-2026-12-01-2` | reject | Approved tip no longer merges into main (security.ts, creators.ts, wiki.ts) |
| `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2` | reject | Approved tip no longer merges into main (frontier.ts) |

Still approved and merging cleanly: `agents/branch-fixer-2026-12-01`, `agents/tech-scout-2026-12-01-2`.

## What a human should look at

- The mojibake in lineage-curator-2026-12-02 passed the type check and all tests. A test that rejects the byte sequence C3 A2 C2 80 C2 99 (or any "â" followed by C1 control characters) in `src/data` would catch it next time.
- The main checkout had an uncommitted change to `src/data/portraits.ts` when this run started, left there by another agent. I did not touch it.
