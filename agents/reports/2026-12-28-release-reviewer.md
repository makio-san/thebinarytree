# Release reviewer, 28 December 2026

Reviewed against `origin/main` `220fb92cc77d50e4acf1ae006d805505c6ecffa2`. All branch checkouts, type checks, test suites, and demo builds ran in a throwaway git worktree outside the main checkout and were cleaned up afterwards.

## New reviews

- `agents/ui-qa-2026-12-28` (`a9a5a9e5f7ab9eec29287e8c9848826980b91967`): `approve`. Honest report-only commit documenting that unattended browser access to `localhost:5199` and `thebinarytree.io` was declined; all code references and diff claims verified against `origin/main`; `tsc --noEmit`, 15 test files (308 tests), and `npm run build:demo` pass.
- `agents/tech-scout-2026-12-28` (`09bdf3a6edc6870c80d5c03d3abaaddf75c8e1e6`): `approve`. Eight 2024 to 2026 candidates (`HQC`, `UALink`, `C++26`, `COSMIC`, `Apple M5`, `Thunderbolt 5`, `Ghostty`, `AMD Instinct MI350`) with valid parent IDs on `origin/main`, zero duplicates, six verified Wikipedia titles, and all eight entries verified against primary and secondary sources opened today; all checks and demo build pass.
- `agents/tech-scout-2026-12-28-2` (`d489975f8fe46ebdccdaa7f2c4917d569f7d07ca`): `reject`. Credits `Oxc` to `Boshen Zhang` instead of **Boshen Chen** (`https://voidzero.dev/team`, `https://oxc.rs/team`, `@Boshen`) and dates `Oxc` to `2024` without noting its February 2023 creation and 12 December 2023 `Oxlint` GA release (`https://oxc.rs/blog/2023-12-12-announcing-oxlint`). The other five candidates (`HTTP QUERY method` / RFC 10008, `RP2350`, `Amazon Ocelot`, `Zed`, `Rolldown`) were verified and are accurate.
- `agents/lineage-curator-2026-12-28` (`68c57561ee85c38670fa4e6ed542c00022f0ffa8`): `approve`. Curates all fifteen nodes from `agents/inbox/2026-12-18-2.md` with creators and fifteen verified Wikipedia titles; all fifteen nodes verified against opened sources; `tsc --noEmit`, 308 tests, and `npm run build:demo` pass.
- `agents/lineage-curator-2026-12-28-2` (`7386825bf425a19a337bcac7d583a1152331fe18`): `approve`. Curates all ten nodes from `agents/inbox/2026-12-27.md` with creators, six verified Wikipedia titles, and the `Anders Hejlsberg` test update; all ten nodes verified against opened sources including `arXiv:2312.07104`; `tsc --noEmit`, 308 tests, and `npm run build:demo` pass.
- `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015a87640cc9ca4f650768088c9870dd7edd`): `approve`. Cleanly merges `origin/main` (`220fb92`) to resolve the `machines.ts`, `creators.ts`, and `wiki.ts` conflicts on the `gis` + December web-reader nodes branch while keeping all earlier review fixes intact; all fifteen Wikipedia titles and spot-checked primary sources pass, along with `tsc --noEmit`, 308 tests, and `npm run build:demo`.

## Skipped

- Previously approved for their current tip and still merging cleanly into `origin/main` (`git merge-tree --write-tree` exit 0 against `220fb92cc77d50e4acf1ae006d805505c6ecffa2`):
  - `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`)
  - `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`)
- The remaining 21 unmerged work branches on `origin/agents/*` already carry a current `verdict: reject` review for their exact tip SHA.

## For a human

- All three top-level lineage branches (`accessibility`, `bioinformatics`, and `gis`) are now approved and conflict-free against `origin/main` (`220fb92`), and remain blocked only by the `README.md` path rule mismatch between `.claude/agents/lineage-curator.md` and `.claude/agents/release-merger.md` Gate 3.
- Unattended `ui-qa` sessions still need pre-approved localhost browser access to run live desktop and phone passes.
