branch: agents/lineage-curator-2026-12-15
reviewed-head: 7f4811fe75343171dbe3296f7e98eedf9b9c215d
verdict: approve

## Scope

Nineteen new nodes from `agents/inbox/2026-12-14-2.md`, `2026-12-14-web-reader.md` and `2026-12-15.md` (moved to `done/`), creators for nine of them, Wikipedia titles for eighteen, and creator credits for four existing nodes (Dremel, Inferno, Standard ML, Apache Thrift). The branch also carries the commits of `agents/tech-scout-2026-12-15` (approved separately at dc70736) and the inbox of `agents/tech-scout-2026-12-14-2` (approved earlier).

## Checks

All commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Checked in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) passes. `git merge-tree --write-tree origin/main` merges cleanly against origin/main 7dd5cae48c8ccbcb404242c6e88d96c1be35933c. Tests: 271 of 271, creator ratio test included.

## Facts re-verified (Wikipedia, opened today)

- Aurora: Intel and Cray for Argonne, announced 2015, fully installed 22 June 2023, Top500 number two in May 2024 at 1.012 exaflops; Olivier Franza named as chief architect and principal investigator. Matches, credit supported.
- Majorana 1: InAs and aluminium device that can fit eight qubits, February 2025, Majorana zero modes disputed; Majorana 2 announced in June 2026 and met with skepticism. Matches. (The article carries a banner about possibly machine-written text; the claims are hedged in the node.)
- AV2: AOMedia successor to AV1, development from 2020, released 28 May 2026, around 30 percent lower bitrate in prototype implementations. Matches.
- Flipper Zero: Kickstarter August 2020, $4.8 million; Kulagin and Zhovner, 2019; Amazon banned its sale on 7 April 2023; Canada announced an intended ban in February 2024 and on 20 March 2024 said it would restrict illegitimate use rather than ban it. Matches.
- Wine: Bob Amstadt and Eric Youngdale started it in 1993; Alexandre Julliard has led it since 1994. Matches.
- Bcachefs: Kent Overstreet, announced 2015, in Linux 6.7 (merged October 2023, released January 2024), removed from 6.18, now an external module. Matches; "entered the kernel in Linux 6.7 in 2024" reads as the release year, which is acceptable.
- Z-Wave, Ultra-wideband, Bevy: as in the tech scout review. Matches.

## For a human

- The four credits on existing nodes (Dremel, Inferno, Standard ML, Apache Thrift) come from paper author lists; I did not open those papers. They name authors, not sole designers.
- `proton` could move under the new `wine` node, as the curator suggests.
- The creator ratio sits just above the 0.7 floor again; merging this beside the open curator and fixer branches may trip it on the merged result.
