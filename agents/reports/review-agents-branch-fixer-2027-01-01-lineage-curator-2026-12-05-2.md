branch: agents/branch-fixer-2027-01-01-lineage-curator-2026-12-05-2
reviewed-head: e172d5b167beb266f2d80e3a1a07bf67b6fd3622
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`) flagged in the 31 December (run 2) rejection of `agents/branch-fixer-2026-12-31-lineage-curator-2026-12-05-2` (`446949ffdb7513caced3a3205d70b0bca25f4149`) by merging `origin/main` (`3c73488da8a48f078522ea0bcad33c2543285be3`) and preserving all entries from both sides without dropping or duplicating any node ID, creator entry, or Wikipedia title.

- All four original rejection reasons from `review-agents-lineage-curator-2026-12-05-2.md` remain resolved (`lighthill-report` absent from `src/data/`, archived inbox files match `origin/main`, `odyssey-gis` 1978/1982 summary matches the Harvard Laboratory source, and review-note phrasing is absent from `arc-info`).

## Checked

- All 21 commits ahead of `origin/main` are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`3c73488da8a48f078522ea0bcad33c2543285be3`): `src/data/**`, `agents/**`, and the lineage-count update in `README.md` instructed by `.claude/agents/lineage-curator.md` (note: `release-merger` Gate 3 skips `README.md` diffs on data branches until handled by a human).
- Batched English Wikipedia API check (`redirects=1`, HTTP 200): all 15 added titles (`EdDSA`, `NonStop (server computers)`, `Structured concurrency`, `Geographic information system`, `Canada Geographic Information System`, `Harvard Laboratory for Computer Graphics and Spatial Analysis`, `Dual Independent Map Encoding`, `ArcGIS`, `GRASS GIS`, `Topologically Integrated Geographic Encoding and Referencing`, `PostGIS`, `QGIS`, `OpenStreetMap`, `Google Earth`, and `Leaflet (software)`) resolve directly to live main-namespace articles with zero missing or disambiguation pages, and `CREATORS` and `WIKI_TITLES` have zero duplicate keys.
- Spot-checked facts against Wikipedia extracts and primary sources opened today:
  - `cgis` (`Canada Geographic Information System`, 1963, creator `Roger Tomlinson`, page 1256197): developed for the Government of Canada beginning in the early 1960s for the Canada Land Inventory.
  - `dime` (`Dual Independent Map Encoding`, 1967, page 891012): US Bureau of the Census committee established in 1965, named DIME by George Farnsworth in August 1967, stored in Geographic Base Files, and replaced by TIGER in 1990.
  - `symap` (1966, `Howard T. Fisher` and `Betty Benson`), `odyssey-gis` (1978, `Scott Morehouse`), and `arc-info` (1982, `Jack Dangermond` and `Scott Morehouse`): verified against `Harvard Laboratory for Computer Graphics and Spatial Analysis` (page 47557282).
  - `ed25519` (2011, under `ecc`, creators `Daniel J. Bernstein`, `Niels Duif`, `Tanja Lange`, `Peter Schwabe`, and `Bo-Yin Yang`, page 40775836), `mathlib` (2017, `Mario Carneiro` and `Johannes Hölzl`, `arXiv:1910.09336`), and `leaflet` (2011, `Volodymyr Agafonkin`, joined Mapbox in 2013, page 39869209): all verified.
- Throwaway worktree verification at `e172d5b`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (318 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2027-01-01-lineage-curator-2026-12-05-2` exits 0 (`fdc7e3f9ac0f80da0b5aaa674ef8ea300d78f3d7`).
