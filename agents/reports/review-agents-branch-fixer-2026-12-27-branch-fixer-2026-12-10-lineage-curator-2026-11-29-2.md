branch: agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2
reviewed-head: e82d2f8004c998ab54364f4237f7b6e7a772a961
verdict: approve

## Reasons

Resolves the merge conflict with `origin/main` in `src/data/branches/operating-systems.ts` flagged in the 21 December rejection of `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`95617c3`) by merging `origin/main` (`015c63a502a4722ac031c2aa6a20fd6237871783`) and keeping both sibling children under `windows-nt` (`win32` from `origin/main` and `reactos` from the branch). Every earlier conflict rejection in the chain remains resolved, and no nodes, creator entries, or Wikipedia titles from `origin/main` were dropped.

- Tree grows from 1,642 nodes (`origin/main`) to 1,665 nodes (+23 across the new `accessibility` top-level lineage plus `ceph`, `neo4j`, `universal-hashing`, `tcl`, `reactos`, `openapi`, and `tauri`), with 0 dropped IDs.
- Side tables: `CREATORS` grows from 1,080 to 1,093 keys (0 duplicates, 0 dropped); `WIKI_TITLES` grows from 1,558 to 1,580 unique keys (0 new duplicates, 0 dropped). All 18 distinct Wikipedia titles added by the branch resolve cleanly against the English Wikipedia API.

## Checked

- Full diff against `origin/main` read across all 21 touched paths (`src/data/**`, `agents/inbox/**`, `agents/reports/**`, and the lineage-count update in `README.md` per `lineage-curator.md`), along with all four curator and fixer reports on the branch.
- Gates in a throwaway worktree at `e82d2f8`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 files (304 tests) passed, `npm run build:demo` passed.
- Clean merge with `origin/main` `015c63a502a4722ac031c2aa6a20fd6237871783` (`git merge-tree --write-tree` exit 0).
- Rules: all 11 commits in `origin/main..HEAD` authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no co-author or attribution trailers, no em or en dashes in added lines, no secrets, stray files, or `node_modules`.
- Facts spot-checked against sources opened today (English Wikipedia API extracts and USENIX/project sources):
  - `optacon`: 1971, John Linvill at Stanford with SRI, manufactured by Telesensory Systems from 1971 to 1996. Matches.
  - `dectalk`: 1983, Digital Equipment Corporation based on Dennis Klatt's MIT speech synthesis work, delivered from early 1984. Matches.
  - `jaws` and `nvda`: JAWS released in 1989 by Ted Henter (for MS-DOS, Windows in 1995, top desktop screen reader in WebAIM's 2026 survey); NVDA started by Michael Curran in April 2006 in Python under GPL. Matches.
  - `ceph`: 2006, Sage Weil's UC Santa Cruz doctoral work, presented at OSDI in November 2006, under `google-file-system` (2003). Matches.
  - `universal-hashing`: 1977, Larry Carter and Mark N. Wegman, randomized hash family bounding expected collisions under adversarial input, under `hash-table` (1953). Matches.
  - `tauri`: 2020, Daniel Thompson-Yvetot and Lucas Nogueira, Rust back end with system WebView front end, 1.0 in June 2022, under `electron` (2013). Matches.
