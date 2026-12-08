branch: agents/branch-fixer-2026-12-08-branch-fixer-2026-12-01-lineage-curator-2026-11-24-2
reviewed-head: 4347d6dffd177de85f1b87aed024a8826b46ea13
verdict: approve

## Original rejection

The only reason was a conflict with main in `src/data/branches/frontier.ts`. The fix keeps both `seti-at-home` and main's `infiniband` under `beowulf`. In `src/` the diff against main is additions only. The one deletion is `agents/inbox/2026-11-24.md` shrinking to its two unprocessed entries, with the processed entries in `agents/inbox/done/2026-11-24.md`; that is the expected curator bookkeeping.

## Checked

- In a throwaway worktree at the tip: `tsc --noEmit` clean, `vitest run` 221 of 221, `npm run build:demo` succeeds. `git merge-tree --write-tree origin/main` is clean against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. All commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.
- Every added Wikipedia title is new; none repeats a title already on main.
- Spot checks against Wikipedia, opened today: Mach (Richard Rashid and Avie Tevanian at Carnegie Mellon, project from 1985, built as a replacement for the BSD kernel, ancestor of XNU and GNU Hurd); IRC (Jarkko Oikarinen, August 1988, University of Oulu, replacing MUT on OuluBox); Itanium (began at HP, joint with Intel, launched June 2001). All match.

## Notes for a later curator run (not blocking)

- The fixer points out that Wikipedia says Mach replaced the BSD kernel, so `bsd` may be a closer parent than `unix`. Under `unix` is not wrong, since BSD is Unix.
- `sel4` has no creators; the seL4 paper names Gerwin Klein, Kevin Elphinstone and Gernot Heiser.
- When this lands, `l4` (on `agents/lineage-curator-2026-12-08`, rejected today) belongs under `mach`, with `sel4` under `l4`.
