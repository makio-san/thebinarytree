branch: agents/blog-writer-2026-12-16
reviewed-head: 0999264d2c2f30c8f4e657addfe34c4f6fecc75a
verdict: approve

## Reasons

The post covers exactly what reached main since the 15 December post (b7206ac): the ten nodes from fecd045 and the fact checker's ASIMO, Mars rover and Kiva fixes (7703141, 35edc43). Every sentence matches a node summary or a creators entry on origin/main, and it reads plainly. No photo, so no licence to check.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 8402caafa024f1750ab9c01aeadf81f2fe394ae4.
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.
- Tests: 288 of 288 (the blog test counts the new post).
- Counts: `scripts/og-counts.ts --json` on origin/main gives 1,546 nodes and 20 lineages, as the post says; ten nodes were added since b7206ac, so 1,536 before is right.
- Each claim against main: GNU Screen (Laumann and Bormann, 1987), tmux (Marriott, 20 November 2007, OpenBSD base), DragonFly BSD (Dillon, fork of FreeBSD 4.8, 16 July 2003), illumos (after Oracle discontinued OpenSolaris in 2010, under solaris), SELinux (22 December 2000, NSA and Red Hat as the summary says), Dual_EC_DRBG (NIST around June 2006, NYT 2013, withdrawn 2014), FrodoKEM (30 November 2017, round 3 alternate, ISO, BSI), Transputer (Inmos, Bristol, 1984, child of csp, occam), GraalVM (May 2019, under java), HAProxy (Tarreau, 16 December 2001, beside nginx; twenty five years ago today is right), ASIMO (development stopped 2018, retired 2022), Spirit and Opportunity (ninety Martian days, 2010 and 2018), Kiva (Mountz, D'Andrea, Wurman).
- Every `node:` link resolves to an id on main.
