branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05
reviewed-head: 3980b5a079b6600e4ea004a9c39d6bd0fdad3642
verdict: approve

## Reasons

Fixes `agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05` (7f48d8a), rejected for a conflict in `wiki.ts`. The earlier rejection was only "does not merge into main"; the content was approved before for the same commits and is not judged again beyond the checks below. Merge 3980b5a keeps the branch's five titles and main's thirteen. One new line: `rva23: ['RISC-V International']` in `creators.ts`, added so the merged tree stays above the 70 percent creator coverage floor. Judged as new content: the riscv.org announcement of 21 October 2024 says RISC-V International ratified the RVA23 profile, so the credit is honest.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` all passing and `build:demo` succeeds on the tip and again on the tip merged with origin/main c38add4b7ca1b0659502a2c20b32e35d57797158. 240 tests.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Whole diff against main read: C++20, Intel 18A, Ultra Ethernet, RVA23, sched_ext, OpenTofu, LE Audio, DDR5, SPDX, Jujutsu, the layout test tolerance change, and three reports.
- Facts, opened today:
  - `rva23`: riscv.org, "Santa Clara, Calif. Oct. 21, 2024, RISC-V International ... announced that the RVA23 Profile is now ratified". Matches the summary and the credit.
  - `opentofu`: Wikipedia, fork begun in August 2023 after the Terraform relicensing, renamed on 20 September 2023. Matches.
  - `cpp20`: Wikipedia, approved on 4 September 2020 and published as ISO/IEC 14882:2020 in December 2020. Matches.
  - Also on Wikipedia's RISC-V article: vector extensions mandatory in RVA23U64, as the `rva23` summary says.

## For a human

Creator coverage is at the edge of the 70 percent floor (the fixer saw 900 of 1287). Each merge of uncredited nodes can turn main red; the merger's gates on the merged result will catch it, but crediting a batch on main would stop fixers adding one credit per merge.
