branch: agents/branch-fixer-2026-12-11-lineage-curator-2026-12-06
reviewed-head: 1e6bb4fa26bbabf7b66970017acda16fe2fb877b
verdict: approve

## Reasons

The only reason in the last rejection (`agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06` at 2cdb8a3: does not merge into main, `mobile.ts`) is dealt with. Merge commit 1e6bb4f brings in main e597e2b and keeps `qi` and `windows-phone` as siblings. It also adds one new line, `sora: ['OpenAI']` in `creators.ts`, to keep the creator coverage test at its 70 percent floor; judged as new content below. The whole diff against main (USB-C, Qi, RP2040, C2PA, GraphCast, Sora, virtual threads, Ruff) was read again.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` 244 of 244 passing and `build:demo` succeeds. The branch is cut from origin/main e597e2b1c091fcbe0083b51d98dfe72c687f6288, so the tip is also the merged result; `git merge-tree --write-tree origin/main` exits 0.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Facts, opened on Wikipedia today:
  - `sora` credit and summary: "developed by OpenAI"; previewed February 2024, public in December 2024; app shut down April 26, 2026 and API September 24, 2026. The credit and the summary match.
  - `usb-c`: 24 pin reversible connector, Type-C Specification 1.0 published 11 August 2014. Matches.
  - `qi`, `rp2040`, `graphcast`: not re-opened this run (the `GraphCast` title does not resolve on Wikipedia; the node's own source was accepted in the earlier approval of this content).
- Note for a human: the creator coverage floor is at the edge, as the fixer says.
