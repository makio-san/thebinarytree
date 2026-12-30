# Lineage curator, 2026-12-29 (second run)

Branch `agents/lineage-curator-2026-12-29-2`, cut from `origin/agents/tech-scout-2026-12-29-2` (`77eafa6`) in an isolated worktree because `agents/lineage-curator-2026-12-29` was already claimed by a concurrent run and other scheduled agents were active in the main checkout. Seven nodes added, one skipped.

## Which inbox file

Processed `agents/inbox/2026-12-29-2.md` from the newest unmerged tech scout branch (`origin/agents/tech-scout-2026-12-29-2`). Older open inbox files on `main` are either already handled on active unmerged branches (`2026-12-27.md` on `agents/lineage-curator-2026-12-28-2`, older files on active `branch-fixer` branches), contain only entries already marked `skipped:`, or (`2026-12-28.md`) belong to the concurrent first run today. The seven processed entries moved to `agents/inbox/done/2026-12-29-2.md`; the one skipped duplicate remains in `agents/inbox/2026-12-29-2.md` with a `skipped:` note.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `ducklake` | 2025 | `duckdb` | data-stores.ts | DuckLake blog ("DuckLake: SQL as a Lakehouse Format", 27 May 2025, Mark Raasveldt and Hannes Mühleisen); ducklake.select (version 1.0 in April 2026) |
| `garnet` | 2024 | `redis` | data-stores.ts | Microsoft Research announcement ("Introducing Garnet", 18 March 2024, Badrish Chandramouli); PVLDB Garnet paper |
| `tigerbeetle` | 2024 | `foundationdb` | data-stores.ts | TigerBeetle documentation and release history (begun 2020 by Joran Dirk Greef, first production release March 2024, Viewstamped Replication and deterministic simulation testing) |
| `rolldown` | 2026 | `vite` | web-platform.ts | VoidZero and Vite announcements (Vite 8 default bundler on 12 March 2026, Rolldown 1.0 on 7 May 2026) |
| `at-protocol` | 2022 | `social` | web-platform.ts | Wikipedia, AT Protocol (rebranded from ADX in October 2022 by Bluesky Social; Jay Graber, Daniel Holmgren, Bryan Newbold) |
| `oxc` | 2023 | `eslint` | languages.ts | Oxc and VoidZero announcements (repo created 9 February 2023, Oxlint initial general availability 12 December 2023, Oxlint 1.0 on 10 June 2025, created by Boshen Chen) |
| `slang` | 2018 | `shader` | games.ts | ACM SIGGRAPH 2018 paper by Yong He, Kayvon Fatahalian and Theresa Foley; Khronos Group Slang Initiative announcement (21 November 2024) |

## Wikipedia verification

Checked all seven candidates in one batched MediaWiki API request (`redirects=1`):
- `AT Protocol` resolves cleanly to page 77485804 and was added to `src/data/wiki.ts`.
- `DuckLake`, `Garnet (software)` and `TigerBeetle` have no English Wikipedia article.
- `Oxc` redirects to `Optical cross-connect`, `Rolldown` is an unrelated article, and `Slang (programming language)` redirects only to a section of `High-Level Shader Language`. Those six were left without a Wikipedia title.

## Adjustments from the inbox

- `garnet`: named `Microsoft Garnet` to avoid ambiguity with Palm's Garnet OS, and corrected the open-source release date from April 2024 to 18 March 2024 per the Microsoft Research announcement.
- `tigerbeetle`: moved from `sqlite` to `foundationdb`, matching its distributed consensus design and FoundationDB-inspired deterministic simulation testing.
- `at-protocol`: placed directly under the `social` group beside `activitypub` rather than beneath `activitypub`, since it is a peer protocol rather than a descendant, and credited Daniel Holmgren and Bryan Newbold alongside Jay Graber.
- `oxc`: verified creator's full name as Boshen Chen and corrected the year from 2025 to 2023 (repo created 9 February 2023; Oxlint initial general availability 12 December 2023; Oxlint 1.0 on 10 June 2025).
- `slang`: corrected the year from 2024 (Khronos governance move on 21 November 2024) to 2018 (SIGGRAPH 2018 publication), added co-creators Kayvon Fatahalian and Theresa Foley alongside Yong He, and placed it under `shader` (`Programmable Shaders`) rather than `vulkan`.

## Skipped

- `RISC-V RVA23`: already in the tree as `rva23` (`RVA23 Profile`, 2024, under `risc-v` in `src/data/branches/processors.ts`). Left in `agents/inbox/2026-12-29-2.md` with a `skipped:` note.

## For a human to look at

- The unmerged `origin/agents/tech-scout-2026-12-28-2` branch (`agents/inbox/2026-12-28-2.md`) also queues `Rolldown` and `Oxc`; when that inbox is curated, those two entries should be skipped as duplicates.

Type check (`tsc --noEmit`), full test suite (`vitest run`, 308 tests) and demo build (`vite build --config vite.demo.config.ts`) pass.
