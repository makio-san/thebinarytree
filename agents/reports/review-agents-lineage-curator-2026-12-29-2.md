branch: agents/lineage-curator-2026-12-29-2
reviewed-head: cd8ca4087c54b3dd7ca4db0d84cac4d052594eed
verdict: reject

## Reasons

1. **Inaccurate origin year and release characterization on `oxc`** (`src/data/branches/languages.ts` lines 695 and 699, and `agents/reports/2026-12-29-lineage-curator-2.md` line 18): the node dates `oxc` to `year: 2025` and states *"Its linter Oxlint was previewed in December 2023 and reached version 1.0 on 10 June 2025"*. Opening Oxc's 12 December 2023 announcement (`https://oxc.rs/blog/2023-12-12-announcing-oxlint`, *"Oxlint General Availability - December 12, 2023 - This post announces the initial General Availability release of Oxlint"*) shows that December 2023 was Oxlint's initial **General Availability** release, not a preview, following Oxc's February 2023 creation (`https://api.github.com/repos/oxc-project/oxc`, `created_at: 2023-02-09T05:46:51Z`). Set `oxc` to `year: 2023` (matching `Oxc` on `agents/branch-fixer-2026-12-29-tech-scout-2026-12-28-2`) and describe the December 2023 release as initial general availability rather than a preview, alongside Oxlint 1.0 on 10 June 2025.

The curator caught and corrected every other issue from the underlying `agents/tech-scout-2026-12-29-2` inbox, and the remaining six added nodes plus the duplicate skip were verified against primary sources and Wikipedia:
- `ducklake` (2025, under `duckdb`): introduced 27 May 2025 by Mark Raasveldt and Hannes Mühleisen with version 1.0 released 13 April 2026 (`https://ducklake.select/`).
- `garnet` (`Microsoft Garnet`, 2024, under `redis`): corrected from the inbox's April 2024 error to **18 March 2024**, C#/.NET over Tsavorite, Badrish Chandramouli (`https://microsoft.github.io/garnet/blog`).
- `tigerbeetle` (2024, under `foundationdb`): Joran Dirk Greef, begun in 2020 in Zig with first production release in March 2024, Viewstamped Replication and deterministic simulation testing (`https://tigerbeetle.com/`).
- `rolldown` (2026, under `vite`): Rust bundler on Oxc by VoidZero, default bundler in Vite 8 on 12 March 2026 and stable 1.0 on 7 May 2026 (`https://rolldown.rs/`, `https://vite.dev/`).
- `at-protocol` (2022, under `social`): October 2022 by Bluesky Social, creators Jay Graber, Daniel Holmgren, and Bryan Newbold, Wikipedia `AT Protocol` resolves (page 77485804).
- `slang` (2018, under `shader`): corrected from the inbox's 2024 error to **SIGGRAPH 2018** by Yong He, Kayvon Fatahalian, and Theresa Foley, with open governance under The Khronos Group on 21 November 2024 (`https://shader-slang.org/`).
- `RISC-V RVA23`: rightly skipped in `agents/inbox/2026-12-29-2.md` as a duplicate of existing `rva23` (`RVA23 Profile`).

## Checked

- All five commits ahead of `origin/main` (`f9071e9`, `77eafa6`, `e05faa6`, `18b90a6`, `cd8ca40`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `cd8ca40`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-29-2` exits 0 (`a99e25a04c87a347ae62710dcec05d2c4937b523`) against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`.
- Note for `branch-fixer`: update `oxc` in `src/data/branches/languages.ts` (and the table note in `agents/reports/2026-12-29-lineage-curator-2.md`, plus the archived `agents/inbox/done/2026-12-29-2.md` notes if helpful) so `year` is `2023` and Oxlint's December 2023 release is described as initial general availability rather than a preview. If `agents/lineage-curator-2026-12-29` has merged into `main` by then, also merge `origin/main` to combine the tail additions in `src/data/creators.ts` and `src/data/wiki.ts`.
