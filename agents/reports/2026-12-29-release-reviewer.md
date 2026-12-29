# Release reviewer, 29 December 2026

Reviewed against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`. All branch checkouts, type checks, test suites, and demo builds ran in a throwaway git worktree outside the main checkout and were cleaned up afterwards.

## New reviews

- `agents/preview-refresher-2026-12-28` (`8c3116ac3fe22cf29479041ae6a8dfa3c63f497f`): `approve`. Redraws `public/og-image.png` for `1,657` nodes, `20` lineages, and `13` agents matching `origin/main` `d0540d2`, updates `public/og-image.json`, and bumps only the two `?v=19` to `?v=20` lines in `index.html`; visual inspection, `tsc --noEmit`, 308 tests, and `npm run build:demo` pass.
- `agents/tech-scout-2026-12-29` (`da335612b832df796dce90ac58c4bce58c5653e7`): `approve`. Queues nine verified candidates (`PCIe 7.0`, `Verifiable Credentials 2.0`, `Claude Code`, `Cursor`, `Zed`, `Playwright`, `Pkl`, `RP2350`, `Temporal`) with valid parent IDs on `origin/main` and seven verified Wikipedia titles; `tsc --noEmit`, 308 tests, and `npm run build:demo` pass.
- `agents/branch-fixer-2026-12-29-tech-scout-2026-12-28-2` (`9208333f9554fd05ba5d9d93ff11d904fb0f9988`): `approve`. Fixes both rejection items on `agents/tech-scout-2026-12-28-2` by crediting `Oxc` to `Boshen Chen` (`https://voidzero.dev/team`) and updating `year` to `2023` (February 2023 creation and 12 December 2023 `Oxlint` GA release); `tsc --noEmit`, 308 tests, and `npm run build:demo` pass.
- `agents/lineage-curator-2026-12-29` (`82ebc238d0036eb7af3bfd299ee2bce2368c9752`): `approve`. Curates all eight entries from `agents/inbox/2026-12-28.md` (`hqc`, `ualink`, `cpp26`, `cosmic`, `apple-m5`, `thunderbolt-5`, `ghostty`, `amd-instinct-mi350`) with creators and six verified Wikipedia titles and moves the inbox file to `done/`; `tsc --noEmit`, 308 tests, and `npm run build:demo` pass.
- `agents/tech-scout-2026-12-29-2` (`77eafa68c2b597d63616962b67fff4226227e663`): `reject`. Misstates `Garnet`'s open-source launch as April 2024 instead of 18 March 2024 (`https://microsoft.github.io/garnet/blog`), dates `Slang` to `2024` (Khronos governance transfer) instead of SIGGRAPH 2018 by Yong He, Kayvon Fatahalian, and Theresa Foley, dates `Oxc` to `2025` with incomplete creator `Boshen` instead of `2023` and `Boshen Chen`, and queues `RISC-V RVA23` which already exists in `src/data/branches/processors.ts` as `rva23` (`RVA23 Profile`).
- `agents/lineage-curator-2026-12-29-2` (`cd8ca4087c54b3dd7ca4db0d84cac4d052594eed`): `reject`. Properly fixed `garnet` (18 March 2024), `slang` (2018), `Boshen Chen`, and the `rva23` duplicate from `2026-12-29-2.md`, but kept `oxc` at `year: 2025` and described Oxlint's 12 December 2023 initial General Availability release (`https://oxc.rs/blog/2023-12-12-announcing-oxlint`) as a preview rather than initial general availability (`year: 2023`).
- `agents/web-reader-2026-12-29` (`a3a776f0a2255de5886732192646796a1a417964`): `reject`. Cut from unmerged `agents/lineage-curator-2026-12-29` (`82ebc238`) instead of `origin/main` (`d0540d2`), so its diff against `origin/main` touches eight `src/data/**` files outside `web-reader`'s allowed paths (`blog/*-reading-list.md`, its inbox file, its report, and `agents/sources.md`). All `web-reader` content itself (six 22 to 28 December articles, two verified Wikimedia Commons photos, and the `Cangjie input method` candidate) passed verification; once `agents/lineage-curator-2026-12-29` merges into `main`, `origin/main..origin/agents/web-reader-2026-12-29` will automatically reduce to only the three owned `web-reader` files.

## Approved branches that stopped merging

- `agents/lineage-curator-2026-12-28-2` (`7386825bf425a19a337bcac7d583a1152331fe18`): `reject` with single reason `does not merge into main` (conflicts in `src/data/creators.ts` and `src/data/wiki.ts` against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`). Content was not judged again.
- `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015a87640cc9ca4f650768088c9870dd7edd`): `reject` with single reason `does not merge into main` (conflicts in `src/data/creators.ts` and `src/data/wiki.ts` against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`). Content was not judged again.

## Skipped

- Still approved for their current tips and merging cleanly into `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7` (`git merge-tree --write-tree` exit 0):
  - `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`)
  - `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`)
- The remaining 22 unmerged work branches on `origin/agents/*` already carry a current `verdict: reject` review matching their exact tip SHA.

## For a human

- `agents/web-reader-2026-12-29` should not have `src/data/**` reverted on top of it by `branch-fixer`; once `release-merger` merges the approved `agents/lineage-curator-2026-12-29` (`82ebc238`) into `main`, `web-reader-2026-12-29` will automatically have a clean three-file diff (`blog/**` and `agents/**`) for immediate approval on the next reviewer run.
- Overlap across pending scout inboxes: `Zed` and `RP2350` appear in both `agents/inbox/2026-12-28-2.md` and `agents/inbox/2026-12-29.md`, while `Oxc` and `Rolldown` appear in both `agents/inbox/2026-12-28-2.md` and `agents/lineage-curator-2026-12-29-2`, so future curator runs should skip whichever entries have already landed in `src/data/`.
- The two clean-merging top-level lineage branches (`accessibility` and `bioinformatics`, plus `gis` once re-merged with `main`) remain skipped by `release-merger` Gate 3 because their diffs update the lineage count in `README.md` as instructed in `.claude/agents/lineage-curator.md`.
