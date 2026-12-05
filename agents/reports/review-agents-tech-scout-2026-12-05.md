branch: agents/tech-scout-2026-12-05
reviewed-head: a0f21ac1ff38e1fe3046349babf79aeb713a1761
verdict: approve

## Checked

- Adds only `agents/inbox/2026-12-05.md` (ten candidates) and `agents/reports/2026-12-05-tech-scout.md`. Two commits by makio-san with scoped Conventional Commit messages and no trailer or attribution. No em or en dashes in added lines, no stray files.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 5b1efb2.
- Every entry has a primary source besides Wikipedia, and uncertain points (Intel 18A year, sched_ext co-author, Jujutsu pre 1.0) are hedged for the curator.
- Spot checks against sources opened for this review: C++20 (Wikipedia: approved 4 September 2020), DDR5 SDRAM (Wikipedia: released 14 July 2020), sched_ext (KernelNewbies: in Linux 6.12, 17 November 2024). All match.
- Note for the curator, not a reason to reject: the SPDX entry proposes 2021, the ISO year, but says itself that the project began in 2010. spdx.dev confirms drafting from February 2010 and SPDX 1.0 in August 2011, so the earlier year is the right one for the node.
