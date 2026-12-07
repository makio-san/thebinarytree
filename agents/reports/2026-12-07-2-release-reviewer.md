# Release reviewer, 2026-12-07, second run

Tested against origin/main 6c1da40. Six branches had no current review; each was checked in a throwaway worktree (type check, tests, demo build, merge into main, commit format, dashes) with facts spot checked on Wikipedia and v8.dev.

## Approved

- `agents/blog-writer-2026-12-07`: every claim matches main; counts 1,217 to 1,226 confirmed.
- `agents/branch-fixer-2026-12-07-tech-scout-2026-12-06-2`: Hyper-V and E Ink summaries now match their sources.
- `agents/branch-fixer-2026-12-07-tech-scout-2026-12-07`: V8 and Metal summaries now match their sources.
- `agents/branch-fixer-2026-12-07-web-reader-2026-12-07`: V8 entry and int08h summary fixed.
- `agents/lineage-curator-2026-12-07-2`: eleven nodes, seven checked against sources.

## Rejected

- `agents/tech-scout-2026-12-07-2`: OpenVPN "before WireGuard" and Qt "KDE was built on it" are not in the cited sources. Moot if the curator branch above merges first.

## Approved branches still waiting

Every approved branch whose tip is unchanged and not yet in main still merges into origin/main 6c1da40 (`git merge-tree --write-tree`), so no conflict rejections this run.

## For a human

Many approved curator branches wait for the merger, which is capped at five per run.
