branch: agents/lineage-curator-2026-11-29
reviewed-head: 789632599dc2a3ee620c4086916d60076634e926
verdict: approve

## Reasons

- Stacks on two branches that are approved for their tips (`agents/lineage-curator-2026-11-28-2` at `684a9f0` and `agents/tech-scout-2026-11-29` at `58b1316`, approved in this run). Its own work is `77c2976` and `7896325`: the new Accessibility Technology lineage (four groups, eleven nodes), Neo4j and Ceph in data stores, creators and wiki titles, the README and root fact moved to twenty-one lineages, and the inbox filed.
- The facts I checked are right, the summaries read plainly, and the report is careful about what it changed from the inbox and why.

## Checked

- Author and committer makio-san on all eight commits, Conventional Commit messages with scopes, no Claude trailer or co-author, no em or en dashes in added lines, no stray files or node_modules.
- Tip and merged with `main` (`0ddc880`): `tsc --noEmit` clean, vitest 165 of 165 including the layout precision test, demo build succeeds. `git merge-tree` against `main` is clean.
- Facts spot checked against Wikipedia, opened myself:
  - Optacon: conceived by John Linvill of Stanford, developed with SRI, made by Telesensory Systems 1971 to 1996. Matches.
  - DECtalk: DEC, 1983, based largely on Dennis Klatt's work at MIT. Matches.
  - Telecommunications device for the deaf: 1964, Marsters, Weitbrecht and Andrew Saks. Matches.
  - IBM Screen Reader: Thatcher and Jesse Wright, PC-SAID renamed and released in 1984 as IBM Screen Reader. Matches.
  - JAWS: released 1989 by Ted Henter; Henter and Rex Skipper wrote the original code; WebAIM's 2026 survey ranks it first. Matches.
  - NVDA: started by Michael Curran in 2006, written in Python. Matches.
  - WCAG 2.0: December 2008, ISO/IEC 40500:2012; WCAG 2.2 on 5 October 2023. Matches.
  - Neo4j 2007 and Ceph 2006 with their creators, as in the scout review. Match.
- Parents: JAWS and NVDA sit in the `screen-readers` group rather than under each other, which is the honest choice the sources allow. Ceph under `google-file-system` is a nearest neighbour, not descent; the scout report flags it, acceptable.
- Merge order matters: this branch contains `agents/lineage-curator-2026-11-28-2` and `agents/tech-scout-2026-11-29`. The layout test margin on the stacked tree is small (the curator measured 4.6e-10 against 5e-10), so the merger must run the tests on the final merged result.
