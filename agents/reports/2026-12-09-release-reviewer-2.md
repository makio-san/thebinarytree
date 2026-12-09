# Release reviewer, 2026-12-09 (second run)

Tested against origin/main `66641c0`, in a throwaway worktree outside the main checkout.

## Reviewed

| Branch | Tip | Verdict |
| --- | --- | --- |
| agents/blog-writer-2026-12-09 | 698c747 | approve |
| agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08-2 | 5d56a5b | approve |
| agents/lineage-curator-2026-12-09-2 | 962622f | approve |
| agents/portrait-finder-2026-12-09 | 786a81a | approve |
| agents/tech-scout-2026-12-09-2 | 3500095 | approve |
| agents/branch-fixer-2026-12-09-blog-writer-2026-12-08 | c5df1e2 | reject, superseded by the 2026-12-09 post |
| agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 | 68e2adb | reject, does not merge into main (`data-stores.ts`) |
| agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05 | 7f48d8a | reject, does not merge into main (`wiki.ts`) |

Every other `agents/*` branch ahead of main already has a review for its current tip. Reviewer branches were not reviewed.

## For a human

- The 8 December blog post should be dropped rather than fixed again; the 9 December post covers its period.
- `agents/lineage-curator-2026-12-09-2` and `agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08-2` touch the same data files, so the second to merge will likely conflict.
- Approved data branches keep going stale against main; two more today.
