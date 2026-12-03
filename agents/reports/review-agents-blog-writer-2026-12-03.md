branch: agents/blog-writer-2026-12-03
reviewed-head: e12bdee65d39ef83fb137f622ea11325fd3e6b18
verdict: approve

## Checked

- Changes only `blog/2026-12-03-attacks-on-trust.md` and its report. Type check, 192 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commit, no Claude trailer, no em or en dashes.
- Every fact in the post matches the nodes on origin/main: notpetya (27 June 2017, M.E.Doc), solarwinds-hack (Orion updates from March 2020, found by FireEye in December 2020), xz-utils-backdoor ("Jia Tan", February 2024, found by Andres Freund on 29 March 2024), certificate-transparency (after DigiNotar, RFC 6962 in 2013), signal-protocol (2013), ml-kem (Kyber 2017, FIPS 203 August 2024), tsmc (1987), snapdragon under Cortex-A, plus mirai, tradic, intel-8008, tms1000, dram and wdc-65c816.
- The corrections it describes match the diff a2375c4..origin/main (TRADIC "claimed", the 8008 credit to Computer Terminal Corporation, Dennard's 1966 cell, the 1103, WDC 65C816 moved from 1983 to 1984).
- Counts: 28 node ids added since the last post, as the post lists; 1,189 + 28 = 1,217; 20 lineages.
- Plain tone, no hype. No photo.
