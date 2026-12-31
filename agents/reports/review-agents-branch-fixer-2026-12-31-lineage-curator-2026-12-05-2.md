branch: agents/branch-fixer-2026-12-31-lineage-curator-2026-12-05-2
reviewed-head: 446949ffdb7513caced3a3205d70b0bca25f4149
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`) flagged in the 30 December (run 2) rejection of `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-05-2` (`e5890711c98d77671403d64be51703bdd56f9c50`) by merging `origin/main` (`d78ee26e64374c4104a07fedc194edc3d5a5bcee`) and preserving all entries from both sides without dropping or duplicating any node ID, creator entry, or Wikipedia title.

- All four original rejection reasons from `review-agents-lineage-curator-2026-12-05-2.md` remain resolved (`lighthill-report` absent from `src/data/`, archived inbox files match `origin/main`, `odyssey-gis` 1978/1982 summary matches the Harvard Laboratory source, and review-note phrasing is absent from `arc-info`).

## Checked

- All 20 commits ahead of `origin/main` are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`d78ee26e64374c4104a07fedc194edc3d5a5bcee`): `src/data/**`, `agents/**`, and the lineage-count update in `README.md` instructed by `.claude/agents/lineage-curator.md` (note: `release-merger` Gate 3 skips `README.md` diffs on data branches until handled by a human).
- Batched English Wikipedia API check (`redirects=1`): all 15 added titles (`EdDSA`, `NonStop (server computers)`, `Structured concurrency`, `Geographic information system`, `Canada Geographic Information System`, `Harvard Laboratory for Computer Graphics and Spatial Analysis`, `Dual Independent Map Encoding`, `ArcGIS`, `GRASS GIS`, `Topologically Integrated Geographic Encoding and Referencing`, `PostGIS`, `QGIS`, `OpenStreetMap`, `Google Earth`, and `Leaflet (software)`) resolve directly to live main-namespace articles with zero missing or disambiguation pages, and `creators.ts` and `wiki.ts` have zero duplicate keys.
- Spot-checked facts against Wikipedia extracts opened today:
  - `cgis` (`Canada Geographic Information System`, 1963, creator `Roger Tomlinson`, page 1256197): developed for the Government of Canada beginning in the early 1960s for the Canada Land Inventory.
  - `symap` (1966, `Howard T. Fisher` and `Betty Benson`), `odyssey-gis` (1978, `Scott Morehouse`), and `arc-info` (1982, `Jack Dangermond` and `Scott Morehouse`): verified against `Harvard Laboratory for Computer Graphics and Spatial Analysis` (page 47557282).
  - `ed25519` (2011, under `ecc`, creators `Daniel J. Bernstein`, `Niels Duif`, `Tanja Lange`, `Peter Schwabe`, and `Bo-Yin Yang`): verified against `EdDSA` (page 40775836).
- Throwaway worktree verification at `446949f`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (313 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-31-lineage-curator-2026-12-05-2` exits 0 (`000036e21a3576af069535db0184182dfcb52b72`).
