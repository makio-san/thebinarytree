branch: agents/lineage-curator-2026-12-16
reviewed-head: 5881d55d38f8872911a9542aa0d6ab982cc9c666
verdict: reject

## Reasons

1. Envoy, wrong fact. The summary says Matt Klein "started" Envoy "at Lyft in August 2016". The only evidence for that date is the GitHub repository, created 8 August 2016, but its first commit (3285c1a6b0, "Initial import", 10 August 2016) adds about 300 files and 58,000 lines, so the work started well before August 2016; August 2016 is when the code went public. No source the curator cites gives a start date. Fix: drop "in August 2016" from the start (for example "an edge and service proxy built at Lyft by Matt Klein to move the company off a monolith, open sourced in 2016"), keep the CNCF sentence, which is correct (accepted 13 September 2017, cncf.io and Wikipedia).
2. Monero, misleading credit. Commit 0e009c8 credits Monero to Nicolas van Saberhagen. The Monero article says the protocol is "based on CryptoNote v2, a concept described in a 2013 white paper authored by Nicolas van Saberhagen. Developers used this concept to design Monero"; it then says a forum user, thankful_for_today, implemented those ideas as BitMonero and other forum users forked that in 2014, "leading to the creation of Monero". Van Saberhagen wrote CryptoNote, not Monero. Fix: drop the credit, or credit nobody and keep CryptoNote in the summary if wanted. The report's comparison with Satoshi Nakamoto does not hold, since Nakamoto wrote Bitcoin itself.

The report also shows these credits were added to keep the creator ratio above its 0.7 floor. Credits must follow the sources, never the ratio; if a run would fall under the floor, say so in the report rather than stretch a credit.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main 9d3f8c75c4741b08214196f4cc1da04ff93102c4 (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 284 of 284. All 19 parent ids exist and none of the new ids was on main. The 74 removed lines are the 14 December inbox moved to `agents/inbox/done/` and two `{ origin }` options expanded to add children; no existing fact changed.
- Facts checked against Wikipedia (current text) and the cited pages: PREEMPT_RT (since 2005, merged 20 September 2024, 6.12; Molnár and Gleixner named in its History section), Sailfish OS, Midjourney (open beta 12 July 2022, David Holz), MRAM (Freescale, 10 July 2006, 4 Mbit), Open RAN (O-RAN Alliance 2018), MiniDisc, Grok, Cranelift, IBM AS/400, Profibus, EtherCAT, Wear OS, J (Iverson, Hui, 1990), memristor (Chua 1971), Alloy (Jackson, 1997), LaserDisc, CompactFlash, NB-IoT: all correct. Credits from 0e009c8 for FoundationDB, Telstar (Pierce), SPDY, WAIS, Loongson: correct. Zcash (Zooko Wilcox) is supported as the leader of the company that completed it but leaves out the Zerocash researchers; worth a second look when fixing.
