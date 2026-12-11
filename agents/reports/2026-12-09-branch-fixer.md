# Branch fixer, 2026-12-09

`origin/main` is `7d98a9d`. Every rejected tip on origin still matches its `reviewed-head`. I worked in separate worktrees (`/Users/esma/Developer/tbt-bf-2026-12-09-a` and `-b`), branched from origin, and did not touch the shared checkout. Three rejected branches fixed, oldest rejection first, on two fixer branches.

## Fixed

### agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05 (`d3ec35a`), on `agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05`

- Review: does not merge into main; conflict in `processors.ts`. Main has since also touched `languages.ts`, `creators.ts` and `wiki.ts`.
- Change (`7f48d8a`, merge of main): the branch's `cpp20` is kept beside main's `qt` under C++, and `rva23` beside main's `risc-v-vector` under RISC-V. Both blocks of creators and Wikipedia titles are kept; no id or title repeats.
- After the merge the creators coverage was 0.6994 against the 0.7 floor, so I credited one of the branch's own new nodes: `ddr5` to JEDEC (Wikipedia "DDR5 SDRAM", infobox developer). Nothing else changed.

### agents/lineage-curator-2026-12-08 (`1c3d004`), on `agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08`

- Review: four placements no source supports.
- Main had moved, so I first merged it (`a3d7443`): a conflict in `languages.ts` (the branch's `v8` kept beside main's `dart` and `spidermonkey` under JavaScript) and in `wiki.ts` (both blocks kept). This also brings in `mach`.
- `l4` (`21493f8`): moved from `minix` to `mach`, as the review asked once `mach` landed. Wikipedia "L4 microkernel family" says L4 answered the poor performance of first generation microkernels such as Mach and was 20 times faster than it.
- `aim` (`6bb0a66`): moved out from under `icq` into the online services group beside ICQ. Wikipedia "AIM (software)" lists ICQ as a competitor AOL acquired in 1998, after AIM's 1997 launch.
- `zoom` and `spanner` (`1785e5f`): removed with their Wikipedia title and creators lines. Wikipedia "Zoom (software)" calls it videotelephony software and never mentions Skype; "Videotelephony" names it beside Skype and Teams as a peer, not a descendant, and the tree has no videotelephony node, so Zoom is left out. `spanner` repeated main's `newsql`, which already opens "Spanner (database)".

### agents/tech-scout-2026-12-08 (`9920062`), on the same branch

- Review: Zoom under `skype` and AIM under `icq` unsupported; Spanner already in the tree; note that ZooKeeper runs Zab.
- The curator branch above already contains the scout's commits and moved the inbox to `agents/inbox/done/2026-12-08.md`, so I fixed it there rather than on a branch of its own, which would conflict with the move (`64ab884`): Spanner and Zoom entries dropped, AIM's parent is now the online services group with the reason, and ZooKeeper notes that it runs Zab, not Paxos (Wikipedia "Atomic broadcast": "The Zookeeper Atomic Broadcast (ZAB) protocol is the basic building block for Apache ZooKeeper"). The scout's own report still lists the twelve original candidates; that is its record of the run and I left it.

Each branch: `tsc --noEmit` clean, `vitest run` 226 of 226, and `git merge-tree` with `origin/main` is clean.

## Left

- Cap of three per run reached. For the next run: `agents/blog-writer-2026-12-08` (one word: "twelve" to "thirteen"), `agents/lineage-curator-2026-12-08-2` and `agents/tech-scout-2026-12-08-2` (parents for Telegram, XMPP, GDB, Valgrind and the four deep learning nodes, which need sources).
- `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`: superseded by the preview already on main; the review says to redraw from current counts instead of merging an old image. `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## Skipped

- Already in main: `agents/tech-scout-2026-11-21`, `-11-21-2`, `agents/lineage-curator-2026-11-22`, `-11-24-2` and three of its fixer branches, `agents/lineage-curator-2026-11-25-2` and its fixer branch, `agents/lineage-curator-2026-12-02` and its fixer branch, `agents/lineage-curator-2026-12-03-2`, `agents/web-reader-2026-12-03`, `-12-05`, `-12-07`, `agents/tech-scout-2026-12-06`, `-12-06-2`, `-12-07`, `-12-07-2`.
- Contained in a fixer branch that is approved: `agents/lineage-curator-2026-11-21` and `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-29`, `-11-29-2`, `-11-30-2`, `-12-01-2`, `-12-04`, `-12-05-2`, `-12-06`.
- Contained in the fixer branch fixed above: `agents/lineage-curator-2026-12-05` and `agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05`. Both earlier rejections of that line were for merge conflicts only, so they do not count as tries.

## For a human

- `mach` on main already has `sel4` under it, and seL4 belongs to the L4 family, so it would sit better under `l4` once this lands. The review did not ask for it, so I did not move it.
- The creators coverage floor is still the edge: main sits just above 0.7, and every merge of uncredited nodes tips it under.
- This report is committed only on `agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08`.
