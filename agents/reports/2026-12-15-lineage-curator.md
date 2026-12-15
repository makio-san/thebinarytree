# Lineage curator, 2026-12-15

Branch `agents/lineage-curator-2026-12-15`, cut from `agents/tech-scout-2026-12-15` (not yet merged) with `agents/tech-scout-2026-12-14-2` merged in, so both scout inboxes are on the branch. Worked in a separate worktree, `/Users/esma/Developer/tbt-lineage-curator-2026-12-15`, because the shared checkout's `main` holds two local commits that are not on `origin/main` (the UI QA report and a studio render fix, 14 December); I did not touch them.

## What I took

Every older inbox file is either claimed by an open curator or fixer branch or holds only skipped entries. The unclaimed files were `2026-12-14-2.md` (scout, eight entries), `2026-12-14-web-reader.md` (three) and `2026-12-15.md` (scout, nine). Majorana 1 is in both scout files, so twenty entries make nineteen nodes. All were confirmed and added, and the three files moved to `agents/inbox/done/`.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `av2` | `av1` | 2026 | Wikipedia: AV2 |
| `qualcomm-oryon` | `snapdragon` | 2024 | Wikipedia: Oryon |
| `intel-tdx` | `confidential-computing` | 2023 | Wikipedia: Trust Domain Extensions |
| `dafny` | `functional-logic` group, beside `tla-plus` | 2009 | Wikipedia: Dafny (infobox and body) |
| `unikernel` | `xen` | 2013 | Wikipedia: Unikernel; mirage.io, MirageOS 1.0 announcement (9 Dec 2013) |
| `bcachefs` | `btrfs` | 2015 | Wikipedia: Bcachefs |
| `flipper-zero` | `rfid` | 2020 | Wikipedia: Flipper Zero |
| `majorana-1` | `quantum` | 2025 | Wikipedia: Majorana 1 |
| `wine` | `linux` | 1993 | Wikipedia: Wine (software) |
| `fedora-linux` | `red-hat` | 2003 | Wikipedia: Fedora Linux |
| `asahi-linux` | `linux` | 2021 | Wikipedia: Asahi Linux |
| `ultra-wideband` | `short-range` | 2002 | Wikipedia: Ultra-wideband |
| `z-wave` | `short-range` | 1999 | Wikipedia: Z-Wave |
| `wifi-halow` | `wifi` | 2017 | Wikipedia: IEEE 802.11ah |
| `libp2p` | `ipfs` | 2016 | Wikipedia: Libp2p; docs.ipfs.tech project history |
| `high-na-euv` | `euv-lithography` | 2023 | ASML, "5 things you should know about High NA EUV" (25 Jan 2024) |
| `amd-instinct-mi300a` | `amd-zen` | 2023 | AMD press release, 6 Dec 2023 |
| `aurora-supercomputer` | `frontier-machine` (beside `el-capitan`) | 2023 | Wikipedia: Aurora (supercomputer) |
| `bevy` | `game-engine` | 2020 | Wikipedia: Bevy (game engine) |

## Changes from the inbox

- Dafny is not hung under `tla-plus`: nothing says it descends from TLA+, and the source names ESC/Java and Spec# (neither in the tree) as its forerunners. It sits in the Functional and Logic Languages group as TLA+'s sibling instead.
- Unikernel: dated by MirageOS 1.0 (9 December 2013, from the project's own announcement), with Xen as its first target. Credited to Anil Madhavapeddy, who wrote that announcement and is first author of the 2013 "Unikernels" paper the article cites.
- Wine: kind `component` (a compatibility layer, as `proton` is) and era `personal` for 1993. The summary adds that Alexandre Julliard has led it since 1994.
- Asahi Linux: credited to Hector Martin only. The source says he started it; Alyssa Rosenzweig joined to work on the GPU driver.
- Intel TDX: kept at 2023, the first public availability (Azure, April 2023). The summary also gives the May 2021 proposal and Linux 5.19 in 2022.
- Flipper Zero: the summary gives the Amazon sales stop and that Canada narrowed its proposed ban, both in the article. The 2019 development by Kulagin and Zhovner is the creator credit.
- Z-Wave: Zensys is not credited (a company, not people). The summary drops "one of the two big smart home standards", which the source does not say, and gives the 4,500 product count and the 2025 open standard instead.
- Aurora: credited to Olivier Franza, named in the article as chief architect. Placed beside El Capitan under Frontier, as the scout proposed and as the tree chains its exascale machines.
- AMD Instinct MI300A: the summary says it is the chip El Capitan is built on rather than that El Capitan was "the fastest supercomputer of its time", since the tree's own El Capitan node already says that.
- Majorana 1: both inbox entries merged; the summary keeps the dispute and adds the 2026 Majorana 2 with the same doubts.

## Creators and the ratio

New creators: Dafny (K. Rustan M. Leino), unikernel (Anil Madhavapeddy), Bcachefs (Kent Overstreet), Flipper Zero (Alex Kulagin, Pavel Zhovner), Wine (Bob Amstadt, Eric Youngdale), Asahi Linux (Hector Martin), libp2p (Juan Benet), Aurora (Olivier Franza), Bevy (Carter Anderson).

Ten new nodes have no people in their sources (AV2, Oryon, TDX, Majorana 1, Fedora, UWB, Z-Wave, HaLow, High-NA EUV, MI300A), which put the creator ratio at 0.6975, under the 0.7 floor. Four existing nodes were credited from the papers their Wikipedia articles cite, opened this run, in a commit of their own:

- `dremel`: the seven authors of the 2010 Dremel paper (Melnik, Gubarev, Long, Romer, Shivakumar, Tolton, Vassilakis).
- `inferno`: the five authors of "The Inferno Operating System", Bell Labs Technical Journal 1997 (Dorward, Pike, Presotto, Ritchie, Winterbottom), spelled as already in the table.
- `standard-ml`: Milner, Tofte, Harper and MacQueen, authors of The Definition of Standard ML (revised 1997).
- `apache-thrift`: Mark Slee, Aditya Agarwal and Marc Kwiatkowski, authors of the April 2007 Thrift paper.

## Titles

All eighteen titles resolve in one batched query with `redirects=1`, none missing or redirecting. High-NA EUV has no article of its own and gets no title. Full article bodies were then fetched one at a time; one request hit a 429 after five fetches five seconds apart, so I waited it out (Retry-After 10), slowed to eight seconds and switched to batched wikitext queries. No retry was forced.

## For a human

- `proton` could move under the new `wine` node, since Proton is a patched Wine. I did not move a node another run owns.
- The open branch `agents/lineage-curator-2026-12-14-2` edits several of the same branch files. I put my side table entries above its append points in `creators.ts` and `wiki.ts`, but branch file hunks may still touch nearby lines, so the second of the two to merge may need the fixer.
- The ratio sits just above 0.7 again. Batches of organisation-only hardware will keep tripping it.
- The shared checkout's local `main` is two commits ahead of `origin/main` and eight behind; someone should push or rebase those two commits.

Type check and all 271 tests pass.
