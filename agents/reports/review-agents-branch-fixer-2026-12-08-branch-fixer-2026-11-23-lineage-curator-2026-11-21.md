branch: agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21
reviewed-head: 477ce5aef14eb251dd147777a76279c5522949a3
verdict: approve

## Original rejection

The only reason was a conflict with main in `src/data/branches/peripherals.ts`. The fix merge keeps both sides: the branch's `thunderbolt` and main's `buses` group. The diff against main is additions only in `src/` (no line of main removed), so nothing on main was lost.

## Checked

- In a throwaway worktree at the tip: `tsc --noEmit` clean, `vitest run` 221 of 221, `npm run build:demo` succeeds. `git merge-tree --write-tree origin/main` is clean against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. All commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.
- Every added Wikipedia title is new; none repeats a title already on main.
- Spot checks against Wikipedia, opened today: Siri (spun off from SRI, bought by Apple two months after the February 2010 App Store launch, built into the iPhone 4S launched 14 October 2011); Secure Shell (Tatu Ylönen designed it in 1995, SSH-2 revised standard in 2006); HDMI (founders Hitachi, Panasonic, Sanyo, Philips, Silicon Image, Sony, Thomson, Toshiba, matching `creators.ts`). All match.

## Note for the merger

The fixer reports that this branch and `agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2` merge into main together, and that `agents/branch-fixer-2026-12-08-branch-fixer-2026-12-01-lineage-curator-2026-11-24-2` then conflicts with them (sibling additions). Re-test with merge-tree after each merge.
