branch: agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2
reviewed-head: 28b1eae960a17c83874c0dfefda949082caf0f06
verdict: approve

## Reasons

Resolves the factual rejection on `agents/lineage-curator-2026-12-29-2` (`cd8ca4087c54b3dd7ca4db0d84cac4d052594eed`) and merges `origin/main` (`afb96a60ff46478da2e26892063bf806d5551ac6`) cleanly: updates `oxc` in `src/data/branches/languages.ts` (plus `agents/reports/2026-12-29-lineage-curator-2.md` and `agents/inbox/done/2026-12-29-2.md`) to `year: 2023`, noting its February 2023 start by Boshen Chen and Oxlint's initial general availability release on 12 December 2023 ahead of Oxlint 1.0 on 10 June 2025, while combining the tail entries in `src/data/creators.ts` and `src/data/wiki.ts` with zero duplicates.

## Checked

- All eight commits ahead of `origin/main` (`f9071e9`, `77eafa6`, `e05faa6`, `18b90a6`, `cd8ca40`, `5e737ad`, `b5937f1`, and `28b1eae`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`afb96a60ff46478da2e26892063bf806d5551ac6`): only `src/data/**` (additions only, zero deletions and zero duplicate keys in `creators.ts` or `wiki.ts`) and `agents/**`.
- Batched English Wikipedia API check (`redirects=1`): `AT Protocol` resolves directly to page 77485804 with no redirect or disambiguation.
- Primary-source and Wikipedia verification across added nodes:
  - `oxc` (2023, under `eslint`, creator `Boshen Chen`): verified directly against `https://oxc.rs/blog/2023-12-12-announcing-oxlint` (`article:published_time` `2023-12-12T00:00:00.000Z`, titled `Oxlint General Availability | The JavaScript Oxidation Compiler`).
  - `garnet` (`Microsoft Garnet`, 2024, under `redis`, creator `Badrish Chandramouli`): verified against `https://microsoft.github.io/garnet/blog` (`OSS Announcement`, `datePublished` `2024-03-18T00:00:00.000Z`).
  - `ducklake` (2025, under `duckdb`, creators `Mark Raasveldt` and `Hannes Muhleisen` / `Hannes Mühleisen`): verified against `https://ducklake.select/` (open SQL + Parquet lakehouse table and catalog format introduced May 2025, 1.0 in April 2026).
  - `rolldown` (2026, under `vite`, creator `Evan You`), `slang` (2018, under `shader`, creators `Yong He`, `Kayvon Fatahalian`, and `Theresa Foley`, `https://shader-slang.org/`), `tigerbeetle` (2024, under `foundationdb`, creator `Joran Dirk Greef`), and `at-protocol` (2022, under `social`, creators `Jay Graber`, `Daniel Holmgren`, and `Bryan Newbold`): all match opened sources.
- Throwaway worktree verification at `28b1eae`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` exits 0 (`2274017d4fbafd39ccfdba732f17ec4816892239`).
