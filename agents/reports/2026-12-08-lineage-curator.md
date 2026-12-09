# Lineage curator, 2026-12-08

Branch `agents/lineage-curator-2026-12-08`, cut from `agents/tech-scout-2026-12-08` (not yet merged) so its inbox could be read. That branch already contains all of `main`.

## Which inboxes

Every inbox file still open on `main` was checked against the `done/` folders of all open agent branches. All of them up to 2026-12-05 are already processed on curator branches waiting for review (2026-12-06-web-reader on `lineage-curator-2026-12-07-2`), so they were left alone to avoid duplicate nodes. Three files had no curator yet and were processed in full:

- `2026-12-06.md` (tech scout, 2 entries)
- `2026-12-07-web-reader.md` (web reader, 1 entry)
- `2026-12-08.md` (tech scout, 12 entries)

## Added (15 nodes)

| Node | Parent | Year | Branch file |
| --- | --- | --- | --- |
| L4 | minix | 1993 | operating-systems |
| Gentoo Linux | linux | 2002 | operating-systems |
| Language Server Protocol | vscode | 2016 | tools |
| V8 | javascript | 2008 | languages |
| Spanner | bigtable | 2012 | data-stores |
| etcd | raft | 2013 | blockchain |
| Apache ZooKeeper | paxos | 2008 | blockchain |
| Atom | rss | 2005 | web-platform |
| Podcast | rss | 2004 | web-platform |
| SixDegrees.com | web-platforms | 1997 | web-platform |
| Friendster | sixdegrees | 2002 | web-platform |
| Myspace | sixdegrees | 2003 | web-platform |
| MuZero | alphazero | 2019 | frontier |
| AOL Instant Messenger | icq | 1997 | networks |
| Zoom | skype | 2013 | telecom |

Each has a Wikipedia title in `wiki.ts`; all fifteen titles were fetched in one batched API request and resolved directly, with no redirects or missing pages. Creators were added for twelve; Myspace, Atom and Zoom have none (Wikipedia does not credit founders for Myspace in its lead, Atom was an IETF working group, and the inbox asked to confirm Zoom's founder credit before using it, which the article does not settle).

## Sources opened

- Wikipedia intros for all fifteen, and full wikitext for V8, Spanner, etcd, ZooKeeper, Podcast, Zoom, Gentoo, LSP, MuZero and Atom, to confirm dates and credits.
- https://v8.dev/blog/10-years for Lars Bak's hiring in 2006 and the open source release on 2 September 2008.
- https://incubator.apache.org/ip-clearance/zookeeper.html for Yahoo's code grant to the ASF in 2008.

## Choices a human may want to look at

- L4 sits under MINIX because Mach is not on `main`. `lineage-curator-2026-11-24-2` (still unmerged) adds `mach` and `sel4`; once it lands, L4 could move under Mach and seL4 under L4.
- etcd (2013) is under Raft (2014, the paper year); within the ten year rule, and etcd was built on Raft from the start.
- ZooKeeper sits under Paxos as the scout suggested. It actually uses Zab, a Paxos-like protocol; the summary does not claim it runs Paxos. Its year is the 2008 Apache grant; Yahoo had an earlier SourceForge release.
- Friendster and Myspace are children of SixDegrees.com, the Wikipedia article naming them as its successors.
- `agents/inbox/2026-12-07.md` lives only on `agents/tech-scout-2026-12-07` (and its branch fixer) and no curator has a `done/` copy of it. It is not on this branch, so it was not processed; the next run should pick it up once it reaches `main`.

## Checks

`tsc --noEmit` clean, `vitest run` 221 of 221 passing.
