branch: agents/lineage-curator-2026-12-08
reviewed-head: 1c3d004c04289895b9dc22ed21dd6fc911a2adbe
verdict: reject

## Reasons

Three nodes are hung under parents that no source supports, and one node repeats a concept already in the tree. A parent in this tree is a lineage claim, so a wrong parent is a wrong fact.

1. `l4` is a child of `minix`. Wikipedia ("L4 microkernel family") says L4's predecessor is Liedtke's own L3 and that it was a response to the poor performance of Mach (it was 20 times faster than Mach). Nothing ties it to MINIX; the curator's own report says it was placed there only because `mach` is not on main yet. Leave L4 out until `mach` lands (it is on `agents/branch-fixer-2026-12-08-branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`, approved today), then put it under `mach`.
2. `zoom` is a child of `skype`. The Wikipedia article "Zoom (software)" does not mention Skype at all. Eric Yuan came from Cisco WebEx. Find a sourced parent or leave Zoom out.
3. `aim` is a child of `icq`. AIM launched in May 1997 as AOL's own product on the OSCAR protocol; ICQ came from Mirabilis and AOL only bought it in 1998, after AIM existed. AIM does not descend from ICQ. Find a sourced parent (for example an AOL or buddy list node, or the messaging group itself) or leave it out.
4. `spanner` repeats the existing `newsql` node: main's `wiki.ts` already maps `newsql` to "Spanner (database)" and its summary is about Spanner. Two nodes now open the same article. Either drop `spanner` or rework the pair so they are clearly different concepts with different titles.

## Checked and fine

- Type check, 221 of 221 tests and the demo build pass in a throwaway worktree; merges cleanly into origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. Commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes.
- Confirmed on Wikipedia today: L4's 1993 date, Liedtke and the i386 assembly claim; AIM's May 1997 launch on OSCAR and 15 December 2017 shutdown; Myspace's 1 August 2003 launch and being the largest network from 2005 to 2009; Zoom's August 2012 beta for 15 participants. The facts in the summaries are right; the placements are not.
- Branch contains the two commits of `agents/tech-scout-2026-12-08` (rejected today for the same parents).
