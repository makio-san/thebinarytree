branch: agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2
reviewed-head: 68e2adbc3087f72d9f1300f8e74b16c4a317d660
verdict: approve

## Original rejection

`agents/lineage-curator-2026-11-29-2` at af1b57c was rejected on 2026-12-01 for one reason: it did not merge into main (conflicts in `src/data/creators.ts` and `src/data/wiki.ts`). Its content had been approved before.

- Dealt with: 68e2adb merges origin/main 5b1efb2 into af1b57c. Both conflicts were additions at the end of a map; the merged files keep the branch's 28 and 29 November blocks and main's 30 November block, nothing from main dropped, no key twice. `git merge-tree --write-tree origin/main` on the tip exits 0.

## Checked

- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; authorship makio-san on all seven commits, scoped Conventional Commits, no Claude trailer, no em or en dashes, no mojibake.
- No duplicate node ids across `src/data/branches`; the root has 21 lineages, matching "Twenty-one" in `src/data/index.ts` and the README.
- The 70 deleted lines are bookkeeping only: processed inbox entries moved to `agents/inbox/done/`, the lineage count in README and `index.ts`, and Electron's options reshaped to take its new `tauri` child. No existing node removed.
- Facts re-verified against English Wikipedia: tauri (released June 2020, Thompson-Yvetot and Nogueira, Electron alternative, 1.0 June 2022), reactos (1998 first release, started 1996 as FreeWin95, Windows NT-like), ceph (OSDI 2006, Sage Weil, client merged into Linux 2.6.34 in March 2010), neo4j (2007, Eifrem, Svensson and Neubauer, 1.0 in 2010).

## Minor, not blocking

- The fixer's report for this run is only on `agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02`.
- Tauri summary wording "drawn by the system's own WebView" is a little awkward; ceph under google-file-system and openapi under json are nearest neighbour placements, accepted earlier.
