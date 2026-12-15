branch: agents/tech-scout-2026-12-15
reviewed-head: dc70736acc43f6fd910218190197c3729a9b2b42
verdict: approve

## Scope

Adds `agents/inbox/2026-12-15.md` (nine candidates) and the scout report. Nothing else changes.

## Checks

All commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Checked in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) passes. `git merge-tree --write-tree origin/main` merges cleanly against origin/main 7dd5cae48c8ccbcb404242c6e88d96c1be35933c. Tests: 271 of 271.

## Sources spot checked (Wikipedia, opened today)

- Ultra-wideband: FCC Report and Order of 14 February 2002 authorised unlicensed use from 3.1 to 10.6 GHz; iPhone 11 in September 2019. Matches.
- Z-Wave: developed by Zensys of Copenhagen in 1999. Matches. (The inbox's "one of the two big smart home mesh standards" is not in the article; the curator dropped it.)
- Bevy: Carter Anderson announced Bevy 0.1 on 10 August 2020. Matches.
- Aurora: Intel and Cray for Argonne, fully installed 22 June 2023, number two on the Top500 in May 2024 at 1.012 exaflops. Matches.
- Majorana 1: announced February 2025, InAs and aluminium, disputed. Matches, and the inbox rightly asks for a hedged summary.

Every entry has a primary source and a parent id that exists in the dataset.
