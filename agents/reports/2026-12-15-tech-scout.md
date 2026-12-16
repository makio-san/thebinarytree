# Tech scout report, 2026-12-15

## What I did

- Checked about 250 names against `src/data` and every inbox file, including `agents/inbox/done/`.
- Queued nine candidates in `agents/inbox/2026-12-15.md`: Ultra-wideband, Z-Wave, Wi-Fi HaLow, libp2p, High-NA EUV Lithography, AMD Instinct MI300A, Aurora, Bevy and Majorana 1. Each parent id was looked up in the dataset tree, not guessed.
- Sources: Wikipedia, read through the API in small batches with pauses between requests and no 429s, plus the AMD press release, an ASML article and the IPFS project history page.

## What I skipped and why

- Messaging Layer Security: it is already in the dataset (`messaging-layer-security`). My acronym search missed it at first; a full name search found it.
- Point releases (Python 3.14, Java 25, Swift 6, Rust 2024 edition, Apple M5, TypeScript 7, Thunderbolt 5, PCI Express 6 and 7, HBM4, Google Ironwood): these are minor steps in lines the tree already has.
- Not shipped or not proven: 6G, microLED, Carbon, Hylo.
- Searching for news since the last inbox gave little: a machine translated blog post about a Qwen4 model and a Cloudflare browser engine called Kitesurf, with no primary announcement. I left them out.
- Silicon photonics, Tenstorrent, Ghostty, Rspack, Unison: no clear first year in the sources, or too little proof of lasting impact yet.

## What a human should look at

- Majorana 1 is queued with medium confidence because the claim behind it is disputed. The summary has to stay hedged, or the node can be dropped.
- High-NA EUV: December 2023 was a shipment of the first modules, not production use.
- libp2p: the 2016 date is when the project was spun out, not a release date.
- Main in `/Users/esma/Developer/the-binary-tree` has two local commits that are not on origin and has drifted from it (`c8ddfa9` render fix, `8d55b44` UI QA report). I did not touch them. This branch was cut from `origin/main` in its own worktree.
