branch: agents/lineage-curator-2026-12-28
reviewed-head: 68c57561ee85c38670fa4e6ed542c00022f0ffa8
verdict: approve

## Reasons

Cleanly curates all fifteen entries from `agents/inbox/2026-12-18-2.md` into `foundations.ts`, `frontier.ts`, `languages.ts`, and `networks.ts`, archives the inbox file to `agents/inbox/done/2026-12-18-2.md`, adds creators and Wikipedia titles for all fifteen nodes, and records the run in `agents/reports/2026-12-28-lineage-curator.md`.

- All fifteen Wikipedia titles resolve to live, non-disambiguation articles in a single batched English Wikipedia API query (`redirects=1`), using hyphenated forms (`Model-view-controller`, `Knuth-Morris-Pratt algorithm`, `Boyer-Moore string-search algorithm`) where the canonical titles carry en dashes.
- Uses canonical `Ed Catmull` spelling in `src/data/creators.ts` to match existing entries and `src/data/portraits.ts`.

## Checked

- Full diff and report read across all 8 changed files (`src/data/branches/{foundations,frontier,languages,networks}.ts`, `src/data/creators.ts`, `src/data/wiki.ts`, `agents/inbox/done/2026-12-18-2.md`, and `agents/reports/2026-12-28-lineage-curator.md`).
- Gates in a throwaway worktree at `68c5756`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 files (308 tests) passed, `npm run build:demo` passed.
- Clean merge with `origin/main` `220fb92cc77d50e4acf1ae006d805505c6ecffa2` (`git merge-tree --write-tree` exit 0).
- Rules: all six commits authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no co-author or attribution trailers, no em or en dashes in added lines, allowed `src/data/**` and `agents/**` paths only, no secrets or stray files.
- Facts verified across all fifteen added nodes against Wikipedia extracts and primary/historical references opened today:
  - `bresenham-line-algorithm`: 1962, Jack Elton Bresenham at IBM San Jose for a Calcomp plotter, under `graphics`. Matches.
  - `gouraud-shading` (1971, Henri Gouraud at Utah) and child `phong-shading` (1973 PhD dissertation at Utah by Bui Tuong Phong), under `sketchpad`. Matches.
  - `z-buffering` (1974, Wolfgang Strasser and Ed Catmull) and `texture-mapping` (1974, Ed Catmull Utah PhD thesis), under `sketchpad`. Matches.
  - `amdahls-law`: 1967, Gene Amdahl at the AFIPS Spring Joint Computer Conference, under `supercomputers`. Matches.
  - `model-view-controller` (1979, Trygve Reenskaug on Smalltalk-79 at Xerox PARC) and `design-patterns` (1994, Gamma, Helm, Johnson, and Vlissides, >500,000 copies), under `smalltalk`; `uml` (November 1997 OMG UML 1.1, Booch, Rumbaugh, and Jacobson), under `simula`. Matches.
  - `tcp-congestion-control` (1988 SIGCOMM, Van Jacobson, under `tcp-ip`) and `rsync` (19 June 1996, Andrew Tridgell and Paul Mackerras, under `ftp`). Matches.
  - `levenshtein-distance` (1965, Vladimir Levenshtein, under `hamming-code`), `knuth-morris-pratt` (1970 Morris and Pratt report, 1977 joint paper with Knuth, under `regular-expression`), `boyer-moore` (1977, Robert S. Boyer and J Strother Moore, under `knuth-morris-pratt`), and `disjoint-set` (1964, Bernard A. Galler and Michael J. Fischer; 1975 Tarjan bound, under `linked-list`). Matches.
