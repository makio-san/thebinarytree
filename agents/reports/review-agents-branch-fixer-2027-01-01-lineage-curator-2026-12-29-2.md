branch: agents/branch-fixer-2027-01-01-lineage-curator-2026-12-29-2
reviewed-head: ead141b71933d3eb49031671f5895ab332e6cafe
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`) flagged in the 31 December (run 2) rejection of `agents/branch-fixer-2026-12-31-lineage-curator-2026-12-29-2` (`a4d3a3f5441a1df1d94b0ec3620319581b70ded7`) by merging `origin/main` (`3c73488da8a48f078522ea0bcad33c2543285be3`), keeping `biome` and `oxc` as sibling children of `eslint`, preserving all seven curated `2026-12-29-2.md` nodes (`ducklake`, `garnet`, `tigerbeetle`, `rolldown`, `at-protocol`, `oxc`, and `slang`) alongside `origin/main`'s additions with zero duplicates, and retaining the verified `oxc` `year: 2023` and Oxlint 12 December 2023 general availability fix from `b5937f180265b7ab63e0d792e775de801e343657`.

## Checked

- All twelve commits ahead of `origin/main` (`f9071e90`, `77eafa68`, `e05faa65`, `18b90a67`, `cd8ca408`, `5e737ad4`, `b5937f18`, `28b1eae9`, `f05286bf`, `a4d3a3f5`, `1367633c`, and `ead141b7`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`3c73488da8a48f078522ea0bcad33c2543285be3`): only `src/data/**` (`data-stores.ts`, `games.ts`, `languages.ts`, `web-platform.ts`, `creators.ts`, and `wiki.ts`, with zero duplicate keys in `CREATORS` or `WIKI_TITLES`) and `agents/**`.
- Batched English Wikipedia API check (`redirects=1`, HTTP 200): `AT Protocol` resolves directly to live main-namespace page 77485804 with zero missing or disambiguation pages.
- Spot-checked facts against primary sources and Wikipedia opened today:
  - `oxc` (`Oxc`, 2023, under `eslint`, creator `Boshen Chen`): verified directly against `https://oxc.rs/blog/2023-12-12-announcing-oxlint` (`article:published_time` `2023-12-12T00:00:00.000Z`, titled `Oxlint General Availability`).
  - `ducklake` (`DuckLake`, 2025, under `duckdb`, creators `Mark Raasveldt` and `Hannes Mühleisen`): verified directly against `https://ducklake.select/` (SQL database catalog + Parquet data storage).
  - `slang` (`Slang`, 2018, under `shader`, creators `Yong He`, `Kayvon Fatahalian`, and `Theresa Foley`, `https://shader-slang.org/`), `tigerbeetle` (`TigerBeetle`, 2024, under `foundationdb`, creator `Joran Dirk Greef`, `https://tigerbeetle.com/`), and `at-protocol` (`AT Protocol`, 2022, under `social`, creators `Jay Graber`, `Daniel Holmgren`, and `Bryan Newbold`, Wikipedia page 77485804): all verified.
- Throwaway worktree verification at `ead141b`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (318 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2027-01-01-lineage-curator-2026-12-29-2` exits 0 (`3c12d2a71f1954e70f8f19e1fab7520a1b46737d`).
