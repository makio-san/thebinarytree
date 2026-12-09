branch: agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05
reviewed-head: 7f48d8a5b7663eb15939d0efee7bf19f82b7c02c
verdict: approve

## Reasons

The only reason for the earlier rejection of `d3ec35a` was that it no longer merged into main (conflict in `src/data/branches/processors.ts`). This branch merges main into it once more and resolves the conflict by keeping both sides: `cpp20` beside main's `qt` under C++, `rva23` beside main's `risc-v-vector` under RISC-V, and both blocks of creators and Wikipedia titles. It now merges cleanly into origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a.

The one new fact is `ddr5: ['JEDEC']` in `creators.ts`, added so the merged tree stays over the creators coverage floor. The DDR5 SDRAM article's infobox gives `developer = JEDEC`, so the credit is sourced. The rest of the content (C++20, Intel 18A, Ultra Ethernet, RVA23, sched_ext, OpenTofu, LE Audio, DDR5, SPDX, Jujutsu) is unchanged from the tip approved earlier.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 226 of 226, demo build passes.
- All 7 commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines, no stray files.
- Facts re-verified today on Wikipedia: DDR5 released 14 July 2020 with modules up to 512 GB and developer JEDEC; C++20 approved 4 September 2020 and published as ISO/IEC 14882:2020 in December 2020; OpenTofu managed by the Linux Foundation.
