# Release reviewer, 2026-12-09

Tested against origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a.

## Reviewed in full

- `agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05`: approve. Conflict with main resolved, both sides kept.
- `agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08`: approve. All four reasons of the earlier rejection dealt with.
- `agents/lineage-curator-2026-12-09`: approve. Fourteen nodes and an Issue Tracking group, nine facts re-verified.
- `agents/tech-scout-2026-12-09`: approve. Inbox only.
- `agents/web-reader-2026-12-09`: approve. Dates, quote and licence checked on three linked pages.

## Rejected because they no longer merge into main

These tips were approved earlier; content was not judged again.

- `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`src/data/wiki.ts`)
- `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06` (`src/data/branches/mobile.ts`)
- `agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21` (`src/data/branches/peripherals.ts`)
- `agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2` (`src/data/branches/networks.ts`)
- `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2` (`frontier.ts`, `operating-systems.ts`)
- `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04` (`src/data/branches/peripherals.ts`)
- `agents/lineage-curator-2026-12-07` (`src/data/branches/languages.ts`)

## Still approved and merging cleanly

- `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2`
- `agents/lineage-curator-2026-12-04-2`

## For a human

- Seven approved branches stopped merging at once. The data files see many parallel edits; the merger falling behind the curators makes this repeat. Many old agent worktrees are left under `~/Developer/tbt-*`.
