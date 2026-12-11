# Lineage curator, 2026-12-11 (second run)

Branch `agents/lineage-curator-2026-12-11-2`, cut from `agents/tech-scout-2026-12-11-2` (not yet merged) so its inbox file could be read. Eighteen nodes added.

## Which inbox files

The morning run's branch `agents/lineage-curator-2026-12-11` has already merged. Every older open inbox file is either taken by an unmerged curator or branch fixer branch (checked with `git diff main...<branch> -- agents/inbox`) or holds only skipped entries. That left three unclaimed files, oldest first: `2026-12-11.md` (8 entries), `2026-12-11-web-reader.md` (1) and `2026-12-11-2.md` (10, from the scout branch). Every name and id was searched in `src/data` and on every unmerged `agents/*` branch first, with no match.

## Added

Facts checked today against the Wikipedia articles, in two batched API requests of ten titles each (wikitext and intro), plus idris-lang.org for Idris's author.

| Node | Parent | Year | Checked |
| --- | --- | --- | --- |
| `modbus` | `buses` | 1979 | published 1979 by Modicon, royalty free, serial lines and TCP/IP |
| `can-bus` | `buses` | 1986 | development began at Bosch in 1983, released at the SAE conference in 1986 |
| `labview` | `macintosh` | 1986 | 1.0 in late October 1986, Macintosh only, language G |
| `powerpoint` | `macintosh` | 1987 | released April 20, 1987 by Forethought; Microsoft bought it for about $14 million |
| `gnu-octave` | `matlab` | 1993 | John W. Eaton; alpha 4 January 1993, 1.0 17 February 1994 |
| `mesa-3d` | `opengl` | 1993 | begun by Brian Paul in August 1993, released February 1995 |
| `squeak` | `smalltalk` | 1996 | infobox designers Kay, Ingalls, Goldberg; released 1996 |
| `spdy` | `http-1-1` | 2009 | announced November 2009, in Chrome 6 in September 2010 |
| `jwt` | `json` | 2010 | first published 28 December 2010, RFC 7519 in May 2015; authors Jones, Bradley, Sakimura |
| `tcpdump` | `tcp-ip` | 1988 | written 1988 at LBL by Jacobson, Floyd, Paxson, McCanne |
| `strace` | `sunos` | 1991 | written for SunOS by Paul Kranenburg in 1991, published early 1992 |
| `filemaker` | `relational` group, beside `dbase` | 1985 | grew out of Nashoba's DOS Nutshell; Macintosh release April 1985 |
| `snort` | `firewall` | 1998 | created 1998 by Martin Roesch; Cisco bought Sourcefire in 2013 |
| `nagios` | `snmp` | 1999 | NetSaint released 14 March 1999 by Ethan Galstad, renamed 2002 |
| `varnish-cache` | `http-1-1` | 2006 | 1.0 in 2006; started for Verdens Gang; Poul-Henning Kamp architect |
| `zeromq` | `rabbitmq` | 2007 | started May 2007 by Hintjens and Sustrik; iMatix left AMQP in 2010 |
| `idris` | `agda` | 2007 | released 2007 (Brady's own St Andrews darcs index); idris-lang.org names Edwin Brady |
| `lustre` | `beowulf` | 2003 | begun 1999 by Peter Braam at CMU; production March 2003 at LLNL |

Choices made:

- CAN bus is dated 1986, its public release, not the 1983 design date the scout gave; the summary mentions both.
- FileMaker goes in the relational group next to dBase, not under it, since the scout itself noted it does not descend from dBase.
- ZeroMQ stays under RabbitMQ as the scout proposed. The tree has no AMQP node, and ZeroMQ is the brokerless answer to the AMQP line that RabbitMQ implements.
- Lines in the scout's summaries that the opened sources do not support were left out: "medical gear" for CAN, Wireshark building on libpcap for tcpdump, and "the standard first tool" for strace.
- Origins only where a source places the work: Germany (CAN, Bosch), Norway (Varnish), UK (Idris, St Andrews), USA (PowerPoint, LabVIEW, Squeak, SPDY, tcpdump, Snort, FileMaker).
- No creators for Modbus, CAN bus, LabVIEW, SPDY and FileMaker (companies only). Lustre is credited to `Peter Braam` (Wikipedia links him as Peter J. Braam).

## Skipped

- Neuromorphic computing (`2026-12-11-web-reader.md`): the sources give only "late 1980s" for Carver Mead's proposal, so there is no year to put on it. It stays in the inbox with a `skipped:` note.

## Inbox

- Moved to `done/`: `2026-12-11.md` and `2026-12-11-2.md`, each with a curator note at the top.
- Kept: `2026-12-11-web-reader.md` (neuromorphic computing, skipped).

## Checks

`tsc --noEmit` clean and `vitest run` 244 of 244 passing before each commit. All 18 Wikipedia titles resolve without redirects.

## For a human

- This branch carries the scout's two commits from `agents/tech-scout-2026-12-11-2`, so it should merge after that branch or together with it.
- Neuromorphic computing needs a dated source (Mead's own paper or book from that time would do) before it can go in; TrueNorth and Loihi could follow as children.
