branch: agents/tech-scout-2026-12-31
reviewed-head: fc65f792d90b9d21f3e8e5d6958db86eeb8bad57
verdict: reject

## Reasons

1. **Dead 404 URL listed under `sources:` on `OpenTitan`** (`agents/inbox/2026-12-31.md` line 13): cites `https://security.googleblog.com/2019/11/opentitan-open-source-silicon-root-of.html`, which returns HTTP 404 and could not have been opened as required by `.claude/agents/tech-scout.md` (`sources: <urls you opened>`).
2. **Unverified claims in `Apple C1` and `Group Relative Policy Optimization (GRPO)` summaries** (`agents/inbox/2026-12-31.md` lines 34 and 146): `Apple C1` states that the C1 cellular modem *"integrates Sub-6 GHz 5G, Gigabit LTE, and satellite connectivity"*, conflating iPhone 16e's device-level satellite features with the C1 cellular modem announced in Apple's 19 February 2025 Newsroom release; `GRPO` asserts that the algorithm *"halves memory overhead"*, a specific quantitative claim not stated in `arXiv:2402.03300`.
3. **Duplicates `DuckLake` and `Garnet` already curated on `agents/branch-fixer-2026-12-31-lineage-curator-2026-12-29-2` (and omits `DuckLake` co-creator `Hannes Mühleisen`)** (`agents/inbox/2026-12-31.md` lines 37-46 and 59-68): merging this scout branch on its own would place unprocessed `DuckLake` and `Garnet` entries in `agents/inbox/2026-12-31.md` alongside their curated dataset entries (`ducklake` and `garnet`).

The remaining entries (`Caliptra`, `Lance`, `Incus`, and `SLSA`) and parent IDs were verified against primary sources.

## Checked

- Both commits ahead of `origin/main` (`ccf39efce60886b5cf8e4bf51f06a812eed34c7f` and `fc65f792d90b9d21f3e8e5d6958db86eeb8bad57`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `fc65f79`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (313 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/tech-scout-2026-12-31` exits 0 (`269fdc4bf10a25d72fcb03e4c0431ffbff59a7c6`).
- Note for `branch-fixer`: **do not open a separate fixer branch for this scout branch**. `agents/lineage-curator-2026-12-31` (`785529ae88590b10e453e673f07916eeccb9d179`) already builds directly on top of `fc65f792d90b9d21f3e8e5d6958db86eeb8bad57`, skips `DuckLake` and `Garnet` with `skipped:` notes, fixes `apple-c1` and `grpo` in `src/data/`, archives the curated entries to `agents/inbox/done/2026-12-31.md`, and is approved in this same review run; once `release-merger` merges `agents/lineage-curator-2026-12-31`, `fc65f792` will be contained in `origin/main`.
