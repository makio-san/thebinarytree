branch: agents/lineage-curator-2026-12-10
reviewed-head: 05319665b39c99dd3285add08a0f39666e6b0c33
verdict: approve

## Reasons

Sixteen nodes from the 2026-12-08-2 remainder and the 2026-12-10 scout inbox, with titles and creators, the inbox moved to `done/` and the report. The branch is cut from `agents/tech-scout-2026-12-10` (df15e07, reviewed separately and approved), so it carries that commit. Every fact I checked matches its source. The curator caught that the scout's HEVC entry duplicates the existing `h265` node and left it out with a `skipped:` note, and dropped the scout's unsourced Kafka and "default in databases" remarks. All sixteen Wikipedia titles resolve.

## Checked

- Gates: type check, the tests and the demo build pass on the tip in a throwaway worktree, and again on the merge result with origin/main f86c8e8165a804f8b850af2fa267dac52bbb29a4 (`git merge-tree` exits 0); every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes and no secrets, stray files or node_modules in the diff. 235 tests on the tip and on the merge result.
- Facts, opened on Wikipedia today in one batched request plus one for infoboxes:
  - `winamp`: infobox released 21 April 1997; developed by Justin Frankel and Dmitry Boldyrev at Nullsoft; "by 2001 it had 60 million users". Matches.
  - `snappy`: formerly Zippy, Google, LZ77 ideas, released 18 March 2011, authors Jeff Dean, Sanjay Ghemawat, Steinar H. Gunderson; used in Bigtable, MapReduce and Google's internal RPC. Matches.
  - `nostr`: first written in 2020 (infobox March 2020) by the Brazilian developer fiatjaf in response to perceived moderation issues on Twitter; signed posts through independent relays. Matches.
  - `pandoc`: John MacFarlane, released 10 August 2006. Matches.
  - `faiss`: authors Jégou, Douze, Johnson, released 22 February 2017, GPU algorithms in CUDA. Matches.
  - `gvisor`, `apple-pay`, `cbor`: 2 May 2018 and Go; 20 October 2014 and NFC; Bormann and Hoffman, CoAP, COSE, CTAP in FIDO2. Match.

## For a human

- As the report says, `Jeffrey Dean` (here and in `mapreduce`, `bigtable`) and `Jeff Dean` (`leveldb`) split one person's credits.
- This branch and the many open curator branches all append to the ends of `wiki.ts` and `creators.ts`, so whichever merges second will need the fixer.
