branch: agents/tech-scout-2026-12-18-2
reviewed-head: 69f9eae372ffd0701d1ad9115599aa0bb395606f
verdict: approve

## Reasons

Clean inbox-only scout run adding fifteen classic raster graphics, string algorithm, software design, and networking candidates.

- Changes only `agents/inbox/2026-12-18-2.md` and `agents/reports/2026-12-18-2-tech-scout.md`.
- All ten named parent IDs (`graphics`, `sketchpad`, `smalltalk`, `simula`, `tcp-ip`, `supercomputers`, `regular-expression`, `hamming-code`, `linked-list`, `ftp`) exist in `src/data/branches/` on `origin/main`.
- No duplicates found against `src/data/branches/` (20 files) or `agents/inbox/` (95 files, including `done/`) on `origin/main`.

## Checked

- Full diff and report read.
- Gates in a throwaway worktree at `69f9eae`: `tsc --noEmit` clean, `vitest run` 14 of 14 files (302 tests) passed, `build:demo` passed.
- Clean merge with `origin/main` `cc09df9e6997d36080e7298300058f5415a2fee9` (`git merge-tree --write-tree` exit 0).
- Rules: both commits authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no trailers or AI attribution, no em or en dashes, no secrets, stray files, or `node_modules`.
- Facts spot-checked directly against Wikipedia API and Crossref API today:
  - Bresenham's line algorithm: Jack Elton Bresenham at IBM San Jose, 1962. Matches.
  - Gouraud shading: Henri Gouraud, 1971, corner lighting interpolation. Matches.
  - Phong shading: Bui Tuong Phong, University of Utah 1973 PhD dissertation (and 1975 paper). Matches.
  - Z-buffering: Wolfgang Straßer 1974 PhD thesis and Edwin Catmull 1974. Matches.
  - Knuth-Morris-Pratt algorithm: Morris and Pratt 1970 UC Berkeley TR-40, first linear-time string search, joint 1977 paper. Matches (report flags medium confidence on 1970 vs 1977).
  - TCP congestion control: Crossref `10.1145/52325.52356` ("Congestion avoidance and control", V. Jacobson, ACM SIGCOMM CCR, Aug 1988) and Wikipedia (slow start, AIMD, congestive collapse). Matches.
  - Disjoint-set data structure: Wikipedia (Bernard A. Galler and Michael J. Fischer, 1964; Tarjan 1975) and Crossref `10.1145/364099.364331` (May 1964 CACM; note Crossref metadata misspells Fischer as "Fisher", while Wikipedia has the standard spelling "Fischer"). Matches.
  - Design Patterns: 1994, 23 patterns, C++ and Smalltalk examples, over 500,000 copies sold. Matches.
  - Unified Modeling Language: Booch, Rumbaugh, and Jacobson at Rational; UML 1.1 adopted by OMG in November 1997. Matches.
  - rsync: Andrew Tridgell and Paul Mackerras, released 19 June 1996. Matches.
