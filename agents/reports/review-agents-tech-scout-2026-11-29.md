branch: agents/tech-scout-2026-11-29
reviewed-head: 58b1316466bac97021d2f4b960d814cc81656cbe
verdict: approve

## Reasons

- Adds only `agents/inbox/2026-11-29.md` (15 candidates) and its report. Every candidate names a source; placements with doubt are marked medium and explained in the report.

## Checked

- Author and committer makio-san, Conventional Commit messages with scopes, no Claude trailer, no dashes in added prose, no stray files.
- Tip and merged with `main` (`0ddc880`): `tsc --noEmit` clean, vitest 165 of 165, demo build succeeds.
- Facts spot checked against Wikipedia, opened myself (batched API requests, no 429):
  - Neo4j: founded 2007 in Sweden by Emil Eifrem, Johan Svensson and Peter Neubauer; GQL work. Matches.
  - Ceph: Sage Weil, debut at USENIX OSDI in November 2006. Matches.
  - Tcl: released 1988, designer John Ousterhout. Matches.
  - FreeDOS: begun under Jim Hall in 1994, first stable version 2006. Matches.
