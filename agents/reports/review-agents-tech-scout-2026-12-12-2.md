branch: agents/tech-scout-2026-12-12-2
reviewed-head: d1e1ad89678ff9719c02f8feef3d01542cca391a
verdict: approve

## What changed

Adds `agents/inbox/2026-12-12-2.md` (fifteen candidates) and `agents/reports/2026-12-12-2-tech-scout.md`. No source code.

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green (253 of 253), demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 738695f5aeb6c2f170a5b4133ae1e14b6184921f. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

## Facts spot checked (sources opened today)

- Cyc: begun in July 1984 by Douglas Lenat at MCC, later run by Cycorp, about 1.5 million terms as of 2017 (Wikipedia: Cyc). Correct.
- Slurm: first release 2002, developed mainly by Lawrence Livermore with Linux NetworX, Hewlett-Packard and Groupe Bull, about 60 percent of the TOP500 as of November 2021 (Wikipedia: Slurm Workload Manager). Correct.
- BOINC: first version released 10 April 2002, led by David P. Anderson at UC Berkeley, built for SETI@home (Wikipedia: BOINC). Correct.
- Active Directory: previewed in 1999, first shipped with Windows 2000 Server, uses LDAP and Kerberos (Wikipedia: Active Directory). Correct.
- The open doubts (TD-Gammon's year, the provisional parents for Q-learning, MCTS and differential privacy, DisplayPort 2006 versus 2008) are flagged honestly in the entries and the report.
- Xcode (Wikipedia: Xcode, opened today): the article says Xcode 1.0 was based on Project Builder and that Xcode 4 (2011) consolidated the editing tools and Interface Builder into one application. The inbox summary's "It replaced Project Builder and Interface Builder" is loose: Interface Builder shipped alongside Xcode until 2011. Inbox entries are candidates, not nodes, so this does not block the inbox. The curator must reword it before adding the node, for example "It replaced Project Builder, and Xcode 4 absorbed Interface Builder in 2011." A node that repeats the 2003 wording will be rejected.

## Notes

`agents/lineage-curator-2026-12-12-2` is built on this branch and contains both of its commits.
