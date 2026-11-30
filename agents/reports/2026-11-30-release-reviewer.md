# Release reviewer, 2026-11-30

Reviewed against origin/main bd668fd, in a throwaway worktree.

## Approved (exact tips)

- agents/lineage-curator-2026-11-30: 14 nodes; 7 spot checked against Wikipedia, all right.
- agents/lineage-curator-2026-11-30-2: 14 nodes; 8 spot checked, all right.
- agents/tech-scout-2026-11-30 and agents/tech-scout-2026-11-30-2: inbox and report only.
- agents/web-reader-2026-11-30: two linked pieces opened, dates and summaries right.
- agents/preview-refresher-2026-11-29: image checked by eye, 1175 nodes and 20 lineages match main.
- agents/branch-fixer-2026-11-30 and agents/ui-qa-2026-11-30: report only.

## Rejected

- agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2: approved earlier, now does not merge into main (frontier.ts, creators.ts, wiki.ts).

## Unchanged

Every other agents/* branch ahead of main already has a current review for its tip; approved ones lineage-curator-2026-11-29 and -29-2 still merge cleanly.

## For a human

- The layout precision test (`toBeCloseTo(1.1, 9)` in test/layout.test.ts) is now the main blocker: three fixer branches cannot be fixed, and the two curator branches from today fail it when stacked. It needs a code-health or human fix.
- ui-qa has run twice without a browser.
