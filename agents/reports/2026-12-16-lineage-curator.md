# Lineage curator, 2026-12-16

Branch `agents/lineage-curator-2026-12-16`, cut from `agents/tech-scout-2026-12-16` (not yet merged) with `agents/tech-scout-2026-12-15-2` (also not merged) merged in, so both scout inboxes are on the branch. Worked in a separate worktree, `/Users/esma/Developer/the-binary-tree-curator`, because the shared checkout's local `main` still holds two commits that are not on `origin/main` (the UI QA report and a studio render fix, 14 December). I did not touch them.

## What I took

Every older inbox file is either claimed by an open curator or fixer branch or holds only skipped entries. The unclaimed ones were the six entries left in `2026-12-14.md` and the thirteen in `2026-12-15-2.md`. All nineteen were confirmed and added. `2026-12-16.md` (eight entries) is left for the next run, to keep this one near twenty.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `sailfish-os` | `linux` | 2013 | Wikipedia: Sailfish OS |
| `ibm-as400` | `minicomputers` group | 1988 | Wikipedia: IBM AS/400 |
| `j-language` | `apl` | 1990 | Wikipedia: J (programming language) |
| `alloy` | `functional-logic` group, before `tla-plus` | 1997 | Wikipedia: Alloy (specification language) |
| `cranelift` | `wasm` | 2016 | Wikipedia: Cranelift |
| `grok` | `llm`, beside `claude` and `gemini` | 2023 | Wikipedia: Grok (chatbot) |
| `nb-iot` | `lte` | 2016 | Wikipedia: Narrowband IoT |
| `open-ran` | `5g-nr` | 2018 | Wikipedia: Open RAN |
| `mram` | `core-memory` | 2006 | Wikipedia: Magnetoresistive RAM (history timeline) |
| `memristor` | `components` group | 1971 | Wikipedia: Memristor |
| `preempt-rt` | `linux` | 2005 | Wikipedia: PREEMPT RT |
| `envoy` | `nginx` | 2016 | Wikipedia: Cloud Native Computing Foundation (Envoy section); GitHub envoyproxy/envoy (created 8 Aug 2016, first commits) |
| `ethercat` | `modbus` | 2003 | Wikipedia: EtherCAT |
| `profibus` | `modbus` | 1989 | Wikipedia: Profibus |
| `compactflash` | `flash-memory` | 1994 | Wikipedia: CompactFlash |
| `laserdisc` | `storage` group, before `cd-rom` | 1978 | Wikipedia: LaserDisc |
| `minidisc` | `audio` group | 1992 | Wikipedia: MiniDisc |
| `midjourney` | `diffusion-model` | 2022 | Wikipedia: Midjourney |
| `wear-os` | `android` | 2014 | Wikipedia: Wear OS |

## Changes from the inbox

- IBM AS/400: not under `ibm-company`, which is an empty group heading dated 1924. It sits in the Minicomputers group with the other midrange machines.
- Alloy: not under `tla-plus`, which it predates by two years and does not descend from. It sits beside TLA+ in the Functional and Logic Languages group, as the 15 December run did with Dafny.
- Grok: not under `chatgpt` but beside it under `llm`, where Claude and Gemini already are. The developer is named as SpaceXSI in the article today, so the summary names no company.
- CompactFlash: under `flash-memory` rather than the bare Storage group, and kind `component` like the other storage media (the inbox said `device`). Same for LaserDisc and MiniDisc.
- Envoy: credited to Matt Klein. The scout could not open a source; the GitHub repository's first commits (8 to 16 August 2016) are his. It has no Wikipedia article of its own, so no title.
- Summaries were cut back to what the sources say: no "main rival to watchOS" for Wear OS (the article says Samsung sells most Wear OS watches since its 2021 switch from Tizen) and no service mesh claim for Envoy.

## Creators and the ratio

The creator ratio was 1001/1429 = 0.7005 before this run, right at the 0.7 floor. Six new nodes name people (J: Iverson and Hui; Alloy: Daniel Jackson; memristor: Leon Chua; PREEMPT_RT: Ingo Molnár and Thomas Gleixner; Midjourney: David Holz; Envoy: Matt Klein). Thirteen do not, which would have put the ratio at 0.6948. Seven existing nodes were credited from their own Wikipedia articles, opened this run, in a commit of their own that comes first:

- `foundationdb`: Nick Lavezzo, Dave Rosenthal, Dave Scherer (infobox authors).
- `telstar`: John R. Pierce, "who created the project".
- `spdy`: Mike Belshe and Roberto Peon, named as its core developers.
- `wais`: Brewster Kahle and Harry Morris, named as two of its developers.
- `zcash`: Zooko Wilcox, who led the company that completed it.
- `loongson`: Hu Weiwu, its chief architect.
- `monero`: Nicolas van Saberhagen (a pseudonym, infobox author; the tree credits Satoshi Nakamoto the same way).

The ratio is now 1014/1448 = 0.7003. Rejected on the way: Kinect (the "Alex Kipman" hit was a quote box), the optical mouse (Kirsch and Lyon invented the 1980 designs, the node is the 1999 LED mouse), chroot (Bill Joy's 1982 addition postdates the 1979 node).

## Titles

All eighteen titles resolve in one batched query with `redirects=1`, none missing or redirecting. Article bodies came from five batched wikitext queries five seconds apart, no 429s.

## For a human

- The ratio has a margin of one node. The next run will need credits for any uncredited nodes it adds.
- The open `agents/lineage-curator-2026-12-15` branch also appends to `creators.ts` and adds Dafny next to TLA+; whichever merges second may need a small conflict fix in `creators.ts`.
- `agents/inbox/2026-12-16.md` (eight entries) is still queued.
