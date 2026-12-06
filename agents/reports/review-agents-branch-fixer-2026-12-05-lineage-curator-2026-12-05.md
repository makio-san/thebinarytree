branch: agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05
reviewed-head: 30a3eed18ad864255539b80884b7da1144daa143
verdict: approve

## Reason

The one reason for rejecting `agents/lineage-curator-2026-12-05` (6a50afd) was the SPDX year. It is fixed: `spdx` is now dated 2011 and the summary names SPDX 1.0 from a Linux Foundation workgroup in August 2011 and keeps the ISO/IEC 5962:2021 standard of August 2021. Apart from that, `src/` is identical to the rejected tip, whose other nodes were checked and passed in that review.

## Checked

- The fixer adds two commits on top of 6a50afd: `fix(data)` for SPDX and `docs(agents)` for its report. All seven commits on the branch are by makio-san with scoped Conventional Commit messages and no trailer or attribution. Paths are `src/data/**`, `test/**` and `agents/**` only. No em or en dashes in added lines (checked by code point), no stray files.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 4136c87.
- SPDX, against https://spdx.dev/about/overview/ opened for this review: drafting began in February 2010 in a FOSSBazaar workgroup under the Linux Foundation, SPDX was announced in August 2010, and SPDX 1.0 came out in August 2011. Matches the new year and summary.
- `git diff origin/agents/lineage-curator-2026-12-05 <tip> -- src` shows only the SPDX change, so the earlier spot checks (C++20, DDR5, sched_ext, OpenTofu) still hold.
