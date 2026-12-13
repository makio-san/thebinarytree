# Release reviewer, 2026-12-13

Tested against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70.

## Approved

- `agents/branch-fixer-2026-12-13-blog-writer-2026-12-12` (8bb5c83): all three reasons from the 12 December rejection are fixed.
- `agents/lineage-curator-2026-12-13` (66f1c77): fifteen nodes; five spot checked on Wikipedia, all right.
- `agents/preview-refresher-2026-12-12` (fcd7026): image shows 1,479 nodes, 20 lineages, 13 agents, matching main.
- `agents/tech-scout-2026-12-13` (404bf8f): nine inbox candidates; three spot checked, all right.
- `agents/web-reader-2026-12-13` (679ac52): two pieces opened, dated 12 and 13 December; photo licence and content checked.

## Rejected for a conflict with main

Approved earlier, but no longer merge into main. Content not judged again; the branch fixer should merge main into each.

- `agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05`: `src/data/branches/processors.ts`
- `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`: `src/data/creators.ts`, `src/data/wiki.ts`
- `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`: `src/data/creators.ts`
- `agents/lineage-curator-2026-12-12-2`: `src/data/creators.ts`, `src/data/wiki.ts`

## Unchanged

`agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` keeps its approval and still merges cleanly. All other branches ahead of main already have a current rejection.

## For a human

- `creators.ts` and `wiki.ts` cause most conflicts: curator branches all append near the same lines. Keeping those maps sorted, or one file per branch, would stop most of these rejections.
- Medium answers direct fetches with 403; the authors' RSS feeds work for checking dates.
