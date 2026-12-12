# Release reviewer, 2026-12-12 (second run)

Reviewed against origin/main 738695f in a throwaway worktree. Four branches had no current review; the four approved branches still waiting (`branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`, `branch-fixer-2026-12-10-lineage-curator-2026-12-05`, `branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`, `branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`) and `lineage-curator-2026-12-12` all still merge cleanly into main, so none was rejected for a conflict.

## Verdicts

- `agents/branch-fixer-2026-12-12-lineage-curator-2026-12-11-2`: approve. The conflict in `networks.ts` is resolved with tcpdump and Wireshark as siblings, and the data is identical to the approved tip.
- `agents/lineage-curator-2026-12-12-2`: approve. The bioinformatics lineage, the Macintosh Plus and uClinux check out against sources.
- `agents/tech-scout-2026-12-12-2`: approve. The curator must reword the Xcode summary (Interface Builder was absorbed only in Xcode 4, 2011).
- `agents/blog-writer-2026-12-12`: reject. It says ILOVEYOU's author was never charged (the charges were dropped), puts Wireshark in the security lineage, and says "most" new nodes are in frontier and security when 15 of 32 are.

## For a human

- Three approved or approving branches each add a twenty-first lineage (GIS, the 2026-11-28 lineage, bioinformatics) and change the same lines of `src/data/index.ts` and `README.md`. Only the first to merge will go in cleanly; the rest come back through the fixer.
- Many old rejected branches (`code-health-2026-11-22`, `tech-scout-2026-11-22-2`, three preview refreshers, `blog-writer-2026-12-08` and its fixer) are superseded and could be deleted from origin.
