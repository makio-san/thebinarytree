branch: agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 567a015a87640cc9ca4f650768088c9870dd7edd
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/branches/machines.ts`, `src/data/creators.ts`, and `src/data/wiki.ts`) flagged in the 27 December run 2 rejection of `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a094`) by merging `origin/main` (`220fb92cc77d50e4acf1ae006d805505c6ecffa2`) and preserving every node, creator entry, and Wikipedia title from both sides with zero duplicates and zero dropped entries.

- Every reason from the original `agents/lineage-curator-2026-12-05-2` rejection remains resolved: `lighthill-report` is absent from `src/data/`, all four `agents/inbox/done/*.md` files match `origin/main:agents/inbox/*`, `odyssey-gis` (1978, Fortran, 1982 seven-program release, Scott Morehouse) matches the Harvard Lab source, and review-note wording is absent from `arc-info`.
- All fifteen new Wikipedia titles (`EdDSA`, `NonStop (server computers)`, `Structured concurrency`, `Geographic information system`, `Canada Geographic Information System`, `Harvard Laboratory for Computer Graphics and Spatial Analysis`, `Dual Independent Map Encoding`, `ArcGIS`, `GRASS GIS`, `Topologically Integrated Geographic Encoding and Referencing`, `PostGIS`, `QGIS`, `OpenStreetMap`, `Google Earth`, `Leaflet (software)`) resolve directly to live, non-disambiguation main-namespace articles with zero redirects in a batched English Wikipedia API query.

## Checked

- Full diff against `origin/main` read across all 16 changed files (only 3 lines modified on `origin/main` for the `twenty` to `twenty-one` lineage count in `src/data/index.ts` and `README.md` per `.claude/agents/lineage-curator.md`; all other changes are additions).
- Gates in a throwaway worktree at `567a015`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 files (308 tests) passed, `npm run build:demo` passed.
- Clean merge with `origin/main` `220fb92cc77d50e4acf1ae006d805505c6ecffa2` (`git merge-tree --write-tree` exit 0).
- Rules: all commits in `origin/main..HEAD` authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no co-author or attribution trailers, no em or en dashes in added lines, no secrets, stray files, or `node_modules`.
- Facts spot-checked against primary and Wikipedia sources opened today:
  - `ed25519`: verified against `https://ed25519.cr.yp.to/` and Wikipedia `EdDSA` (September 2011 CHES paper by Bernstein, Duif, Lange, Schwabe, and Yang; deterministic signing; no secret-dependent branches). Matches.
  - `mathlib`: verified against `https://arxiv.org/abs/1910.09336` ("The Lean mathematical library", split from core Lean in summer 2017, led by Mario Carneiro and Johannes Holzl at CMU, 15k to 140k lines across 73 contributors). Matches.
  - `cgis` (1963, Roger Tomlinson, Canada Land Inventory), `odyssey-gis` (1978, Scott Morehouse, Harvard Lab), `arc-info` (1982, Jack Dangermond and Scott Morehouse, Esri), `postgis` (May 2001 0.1, April 2005 1.0, Refractions Research), and `tandem-nonstop` (1976, Tandem Computers founded 1974 by Treybig, Green, Katzman, and Loustaunou). Matches.
