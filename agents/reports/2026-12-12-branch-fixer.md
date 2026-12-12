# Branch fixer, 2026-12-12

`origin/main` is `738695f`. I worked in a separate worktree (`/Users/esma/Developer/tbt-bf-2026-12-12-lineage-curator-2026-12-11-2`), branched from origin, and left the shared checkout on `main`. One rejected branch was eligible. Its only rejection reason was a merge conflict with `main`, so it does not count as a try.

## Fixed

### agents/lineage-curator-2026-12-11-2 (`45fcccd`), on `agents/branch-fixer-2026-12-12-lineage-curator-2026-12-11-2`

- Review: does not merge into main, `networks.ts`. The tip was approved on 2026-12-11.
- Merge `6a38621`: under the network tools group, the branch's `tcpdump` (1988) and main's `wireshark` (1998) were added at the same place. I kept both as siblings, tcpdump first by year. Each id appears once. No facts changed, and no credits were added.
- `tsc --noEmit` clean, `vitest run` 253 of 253 (the creator ratio test passed without a new credit), and `git merge-tree --write-tree origin/main` on the new tip is clean.

## Left

- `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` and `agents/blog-writer-2026-12-08`: superseded by a later blog branch, as the review says.
- `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.
- `agents/lineage-curator-2026-12-10-2`, `agents/lineage-curator-2026-12-05-2`, `agents/lineage-curator-2026-11-29`, `-11-29-2`, `agents/lineage-curator-2026-12-05` and their earlier fixer branches: contained in fixer branches whose newest review is an approval (`branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`, `-2026-12-11-lineage-curator-2026-12-05-2`, `-2026-12-10-lineage-curator-2026-11-29-2`, `-2026-12-10-lineage-curator-2026-12-05`).
- Every other rejected branch is already in `main`.

## For a human

- The five superseded branches above appear in every run. Deleting them from origin would shorten the list.
