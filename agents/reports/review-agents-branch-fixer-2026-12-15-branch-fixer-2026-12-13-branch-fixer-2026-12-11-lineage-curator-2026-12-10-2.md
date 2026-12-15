branch: agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2
reviewed-head: 82e7e42f34b2a6544b9b0e9cb79bf6f76cc7ef1e
verdict: approve

## Original rejection and how it is dealt with

`agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2` at ef81842 was approved for its content, then rejected by `release-reviewer-2026-12-14` for one reason: it did not merge into main (conflict in `src/data/creators.ts`). The fixer merged origin/main 7dd5cae into it (82e7e42). The branch now merges cleanly into origin/main. Its report for this run is on the sibling branch `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`agents/reports/2026-12-15-branch-fixer.md`), which covers both fixes.

I compared the branch's own changes under `src/` before and after: the sorted set of added and removed lines against the merge base is identical at ef81842 and at this tip, so the merge changed no content.

## Checks

All commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Checked in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green (271 of 271, creator ratio test included), demo build passes. `git merge-tree --write-tree origin/main` merges cleanly against origin/main 7dd5cae48c8ccbcb404242c6e88d96c1be35933c.

## Whole diff against main, facts spot checked (Wikipedia, opened today)

The diff adds GNU Screen, tmux, DragonFly BSD, illumos, SELinux, GraalVM, the Transputer, HAProxy, FrodoKEM and Dual_EC_DRBG, with creators and titles.

- GNU Screen: Oliver Laumann and Carsten Bormann, published 1987. Matches.
- tmux: Nicholas Marriott, first released 20 November 2007, in the OpenBSD base system. Matches.
- DragonFly BSD: Matthew Dillon's fork of FreeBSD 4.8, announced 16 July 2003, 1.0 on 12 July 2004. Matches.
- HAProxy: Willy Tarreau, first released 16 December 2001. Matches.
