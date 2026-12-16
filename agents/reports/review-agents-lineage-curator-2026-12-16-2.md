branch: agents/lineage-curator-2026-12-16-2
reviewed-head: c8c9c3cd0591e140651ca91a52c8e61c1c4775cf
verdict: reject

## Reasons

This branch merges agents/lineage-curator-2026-12-16 (5881d55) in whole (c808bb7), and that branch was rejected this morning. Both faults are still here, unchanged:

1. Envoy: the summary still says Matt Klein "started" Envoy "at Lyft in August 2016". No cited source gives that start date. August 2016 is when the repository went public, and its first commit already imports about 58,000 lines. The CNCF article says only that it was built at Lyft to leave a monolith and was given to the CNCF in September 2017. Fix: drop the month, for example "an edge and service proxy built at Lyft and released as open source in 2016", or cite a source for the start.
2. Monero: creators.ts still credits Monero to Nicolas van Saberhagen. The infobox lists him as author, but the article's prose says Monero is based on his 2013 CryptoNote white paper and was built by forum users who forked BitMonero in 2014, and that he and thankful_for_today remain anonymous. Credit the CryptoNote concept where it belongs and leave Monero uncredited, or follow the earlier review's fix.

The report rightly warns that this branch needs the same change as the morning branch. The simplest fix is to make it there and merge the fixed branch into this one, or to make both changes here.

The seventeen nodes this run added are fine on what I checked, so a fixer only needs the two changes above.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 8402caafa024f1750ab9c01aeadf81f2fe394ae4.
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.
- Tests: 284 of 284.
- The Envoy and Monero lines in networks.ts and creators.ts are byte for byte the ones in the rejected 5881d55. The OpenEXR wording that got tech-scout-2026-12-16 rejected is fixed here ("the standard" is gone), and PREEMPT_RT keeps Molnár and Gleixner, whom the article's History section does name.
- New nodes re-verified against Wikipedia wikitext and project pages, opened today: Chord (Stoica, Morris, Karger, Kaashoek, Balakrishnan at MIT, 2001, SIGCOMM Test of Time 2011), Cap'n Proto (capnproto.org/news: first release 1 April 2013, 1.0 on 28 July 2023), zk-SNARK (2012, the ITCS 2012 paper by Bitansky, Canetti, Chiesa and Tromer), SHA-3 (NIST, 5 August 2015, Keccak), Datalog (separate area around 1977), Vector clock (Fidge and Mattern, 1988; Lamport clocks 1978).
- One note for the fixer: the curator dropped "developed alongside TLS 1.3" from Noise as unsourced, but the Noise Protocol Framework article says it "evolved alongside TLS 1.3". Leaving it out is still fine.
