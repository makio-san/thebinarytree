# Release reviewer, 14 December 2026 (first run)

Tested against origin/main 0a98ad0.

## Approved
- `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (10a0379): the conflict is resolved, checks green, four facts verified.
- `agents/tech-scout-2026-12-14` (ae8847f): inbox only, three facts verified.
- `agents/web-reader-2026-12-14` (18bba63): dates, summaries, photo licence and inbox sources verified.

## Rejected
- `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (958d391): approved earlier, no longer merges into main (`creators.ts`, `wiki.ts`).
- `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2` (ef81842): approved earlier, no longer merges into main (`creators.ts`).

## Unchanged
- `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` stays approved and still merges cleanly.
- The older rejected branches have current reviews and unchanged tips.

## For a human
- The local `main` in the shared checkout is two commits ahead of origin/main (8d55b44, a UI QA report, and c8ddfa9, a render fix). Those commits sit on `main` itself rather than on an agent branch, so they will not go through review. I left them untouched.
