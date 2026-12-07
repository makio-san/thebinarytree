branch: agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06
reviewed-head: 2cdb8a3d8f16868c06ceff2a3d061e63b7291235
verdict: approve

## The earlier rejection

`agents/lineage-curator-2026-12-06` (fda9ad5) was approved, then rejected only because it stopped merging into main (conflict in `src/data/branches/languages.ts`). Merge commit a671989 brings in origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96. Resolution: `ruff` and main's `mypy` (with child `ty`) both kept as siblings under Python; in `mobile.ts` main's corrected Raspberry Pi facts are kept with the branch's new `rp2040` child. Dealt with.

## Checked

- Apart from the new branch fixer report, the added lines against main equal the added lines of the approved fda9ad5 against its base.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` 212 of 212, `npm run build:demo` passes. Merges cleanly into origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96, merged result 212 of 212.
- Five commits, all makio-san, scoped Conventional Commits, no trailer or attribution, no em or en dashes, no stray files.
- Spot checks against Wikipedia, opened today: RP2040, dual core Cortex-M0+, announced 21 January 2021 on the Pico, first microcontroller designed by Raspberry Pi, successor RP2350. USB-C, 24 pin reversible connector, Type-C Specification 1.0 published 11 August 2014. C2PA and the other nodes were checked in the earlier approval and are unchanged.
