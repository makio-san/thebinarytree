# Lineage curator, 2026-12-14

Branch `agents/lineage-curator-2026-12-14`, cut from `main` (0a98ad0). Every tech-scout branch is already merged.

## What I took

Older inbox files are either claimed by open curator or fixer branches (`lineage-curator-2026-11-29`, `-11-29-2`, `-12-05-2`, `-12-10-2`, `-12-12-2` and their `branch-fixer` follow ups) or hold only skipped entries. The next unclaimed file was `2026-12-13-2.md`, fourteen scout candidates. Thirteen were confirmed and added and moved to `agents/inbox/done/2026-12-13-2.md`. One was skipped and stays in the inbox.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `dendral` | `expert-systems` | 1964 | Wikipedia: Dendral |
| `xcon` | `expert-systems` | 1978 | Wikipedia: Xcon |
| `systolic-array` | `supercomputers` | 1979 | Wikipedia: Systolic array |
| `bitnet` | `online-services` | 1981 | Wikipedia: BITNET |
| `isa-bus` | `ibm-pc-5150` | 1981 | Wikipedia: Industry Standard Architecture |
| `fibre-channel` | `scsi` | 1994 | Wikipedia: Fibre Channel |
| `zip-drive` | `floppy-3-5` | 1995 | Wikipedia: Zip drive |
| `kademlia` | `gnutella` | 2002 | Wikipedia: Kademlia |
| `mix-network` | `public-key` | 1981 | Wikipedia: Mix network |
| `pa-risc` | `risc` | 1986 | Wikipedia: PA-RISC |
| `radius` | `modem` | 1991 | Wikipedia: RADIUS |
| `transmeta-crusoe` | `intel-line` | 2000 | Wikipedia: Transmeta Crusoe |
| `vliw` | `processors` | 1987 | Wikipedia: Very long instruction word |

## Skipped

- High Bandwidth Memory: already in the tree as `high-bandwidth-memory` under `gddr-sdram`.

## Changes from the inbox

- Dendral is dated 1964, not 1965: the article says the project began in 1964. Its parent `expert-systems` is 1965, inside the ten year rule.
- Kademlia hangs under `gnutella`, not `bittorrent`. The article frames it as the DHT generation that replaced Gnutella's flooding search, and BitTorrent adopted it later as the Mainline DHT, so it is not BitTorrent's descendant.
- ISA gets the id `isa-bus` so it cannot be confused with instruction set architecture. The summary says boards kept ISA slots beside PCI, as the source does, rather than that PCI simply replaced it.
- XCON drops "best known commercial expert system", which the source did not state, and gives the rule counts and the 1980 start of use at DEC instead.
- BITNET drops the mailing lists claim; the opened text names email and file transfer.
- Fibre Channel adds that work began in 1988; 1994 is the ANSI approval.
- VLIW stays at 1987, the year Multiflow shipped the first TRACE machines; the source dates the idea only to "the early 1980s".
- Transmeta Crusoe adds the Code Morphing Software name and the power claim the source makes for it.

## Creators and the ratio

New creators: Dendral (Feigenbaum, Buchanan, Lederberg, Djerassi; Bruce Buchanan spelled as already in the table), XCON (John P. McDermott), systolic array (H. T. Kung, Charles Leiserson), BITNET (Ira Fuchs, Greydon Freeman), Kademlia (Petar Maymounkov, David Mazières), mix network (David Chaum), VLIW (Josh Fisher).

ISA, Fibre Channel, Zip drive, RADIUS and Crusoe have no creators: their sources name organisations, not people. That left the creator ratio at 0.699, under the 0.7 the test requires, so two nodes got people from sources opened this run:

- `pa-risc`: the nine architects named in Wikipedia: PA-RISC (Allen Baum, Hans Jeans, Michael J. Mahon, Ruby Bei-Loh Lee, Russel Kao, Steve Muchnick, Terrence C. Miller, David Fotland, William S. Worley).
- `itanium` (existing, uncredited): Bob Rau and Josh Fisher, whom HP hired in 1989 to start the research that became EPIC (Wikipedia: Itanium, History). This also links it with the new VLIW node.

## Titles

All thirteen titles resolve in one batched query with `redirects=1`, none redirecting or missing. Article bodies were then fetched one at a time, five seconds apart. No 429.

## For a human

- The ratio test is close to its floor again (just above 0.7). Further batches of organisation-only nodes will keep tripping it.
- Nine creators on PA-RISC is long for the card; trim it if the layout suffers.
- Tor in `security.ts` could arguably move under `mix-network`; I did not move a node another run owns.

Type check and all 266 tests pass.
