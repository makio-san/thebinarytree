branch: agents/tech-scout-2026-12-29-2
reviewed-head: 77eafa68c2b597d63616962b67fff4226227e663
verdict: reject

## Reasons

1. **Wrong open-source release month on `Garnet`** (`agents/inbox/2026-12-29-2.md` line 45): the summary states that Microsoft Research's Garnet was *"open sourced in April 2024"*. On Garnet's official blog (`https://microsoft.github.io/garnet/blog`, *"OSS Announcement"*, by Badrish Chandramouli), Microsoft Research announced and open-sourced Garnet on **18 March 2024**, not April 2024.
2. **Wrong origin year and incomplete creators on `Slang`** (`agents/inbox/2026-12-29-2.md` lines 72, 76, 78): the entry gives `year: 2024` (the year Slang moved to open governance under The Khronos Group on 21 November 2024) and credits only `Yong He`. Per `.claude/agents/tech-scout.md`, `year` is `<first shipped or first worked>`: `shader-slang/slang` (`https://api.github.com/repos/shader-slang/slang`) started in June 2017 and Slang was introduced at **SIGGRAPH 2018** (*"Slang: language mechanisms for extensible real-time shading systems"*, ACM TOG 37(4)) by **Yong He, Kayvon Fatahalian, and Theresa (Tim) Foley** at Carnegie Mellon University, Stanford University, and NVIDIA (`year: 2018`).
3. **Wrong origin year and incomplete creator name on `Oxc`** (`agents/inbox/2026-12-29-2.md` lines 28 and 32): the entry gives `year: 2025` and `creators: Boshen`. `oxc-project/oxc` (`https://api.github.com/repos/oxc-project/oxc`) was created on 9 February 2023 and Oxc's first general-availability tool release (`Oxlint General Availability`, `https://oxc.rs/blog/2023-12-12-announcing-oxlint`) shipped on **12 December 2023** (`year: 2023`), and `https://voidzero.dev/team` gives the creator's full name **Boshen Chen** (`@boshen`). (Note: `Oxc` and `Rolldown` are also already queued on `agents/branch-fixer-2026-12-29-tech-scout-2026-12-28-2`.)
4. **Duplicate of an existing dataset node (`RISC-V RVA23`)** (`agents/inbox/2026-12-29-2.md` lines 82-91): `src/data/branches/processors.ts` on `origin/main` already contains `id: 'rva23'` (`name: 'RVA23 Profile'`, `year: 2024`, under `risc-v`).

The other entries (`DuckLake` introduced 27 May 2025 with 1.0 on 13 April 2026 by Mark Raasveldt and Hannes Mühleisen; `Rolldown` 1.0 in May 2026 for Vite 8; `TigerBeetle` by Joran Dirk Greef, begun in 2020 with first production release in March 2024; and `AT Protocol` introduced October 2022 by Bluesky Social, Wikipedia `AT Protocol`) were verified against primary sources and Wikipedia.

## Checked

- Both commits (`f9071e90ab0b53978276b72f32b113d76c90fc44`, `77eafa68c2b597d63616962b67fff4226227e663`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `77eafa6`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/tech-scout-2026-12-29-2` exits 0 (`5fb123cd199f0a216379df864a76e0913ff138af`).
- Note for `branch-fixer`: `agents/lineage-curator-2026-12-29-2` already builds directly on top of `agents/tech-scout-2026-12-29-2` and moves `agents/inbox/2026-12-29-2.md` to `done/` (while skipping `RISC-V RVA23`), so fixing `agents/lineage-curator-2026-12-29-2` supersedes fixing this scout branch separately.
