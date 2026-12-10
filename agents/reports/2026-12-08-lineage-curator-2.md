# Lineage curator, 2026-12-08 (second run)

Branch `agents/lineage-curator-2026-12-08-2`, cut from `agents/tech-scout-2026-12-08-2` (not yet merged) so its inbox could be read. That branch already contains all of `main`.

## Which inboxes

Every open inbox file was checked against the `done/` folders of all open agent branches. Files up to 2026-12-06-web-reader, plus 2026-12-06, 2026-12-07-web-reader and 2026-12-08, are already processed on curator branches waiting for review, so they were left alone. Three files had no curator yet:

- `2026-12-07.md` (tech scout, 10 entries; it reached `main` with the branch fixer merge today). Nine added; V8 skipped because `agents/lineage-curator-2026-12-08` already adds `v8`.
- `2026-12-08-web-reader.md` (web reader, 2 entries). Both added.
- `2026-12-08-2.md` (tech scout, 15 entries). The first eight added; the other seven (Dropout, Batch normalization, U-Net, YOLO, FAISS, Winamp, LZ4) stay in the inbox to keep this run near the limit of about 20 entries. Their Wikipedia articles were already read in this run and agree with the inbox, so the next run can take them quickly.

Every candidate id and name was also searched on all open curator, branch fixer and lineage architect branches: no duplicates apart from V8.

## Added (19 nodes)

| Node | Parent | Year | Branch file |
| --- | --- | --- | --- |
| Archie | search-engines | 1990 | networks |
| XMPP | icq | 1999 | networks |
| Gecko | netscape | 1998 | networks |
| Safari | webkit | 2003 | networks |
| DNSSEC | dns | 1997 | networks |
| WikiWikiWeb | web | 1995 | networks |
| GeoCities | web | 1994 | networks |
| Project Gutenberg | arpanet | 1971 | networks |
| Gnutella | napster | 2000 | media |
| Deflate | zip | 1993 | media |
| OpenType | truetype | 1996 | media |
| Metal | opengl | 2014 | games |
| Matplotlib | python | 2003 | languages |
| ECDSA | ecc | 1992 | security |
| Slashdot | web-platforms | 1997 | web-platform |
| Reddit | web-platforms | 2005 | web-platform |
| Telegram | whatsapp | 2013 | telecom |
| GDB | gcc | 1986 | tools |
| Valgrind | gdb | 2002 | tools |

All 19 have a Wikipedia title in `wiki.ts`. The titles were fetched in two batched API requests and every one resolved directly, with no redirects and no missing pages. Creators were added for fourteen. Gecko, Safari, OpenType and Metal are company work with no person credited; DNSSEC has none because the RFC 2065 authors are not the designers of DNSSEC as deployed (the inbox says so too).

## Sources opened

- Wikipedia intros for all 26 candidates of the three files, and full wikitext for XMPP, Gnutella, Gecko, ECDSA, DNSSEC, GDB, Valgrind, Dropout, U-Net, FAISS, LZ4, Metal, Matplotlib, Reddit, Project Gutenberg, Winamp, Archie, PKZIP and ZIP (file format).
- https://www.rfc-editor.org/rfc/rfc2065.txt for the January 1997 date and authors.
- https://www.cs.miami.edu/home/burt/learning/Csc609.142/ecdsa-cert.pdf (Johnson, Menezes and Vanstone) for Vanstone's 1992 proposal and the ANSI X9.62 (1999) and FIPS 186-2 (2000) dates.

## Choices a human may want to look at

- Deflate's year: the inbox marked 1993 as unsourced. The ZIP (file format) article lists version 2.0 of the format as 1993 and the first to allow Deflate, which settles it.
- GDB (1986) sits under GCC (1987), one year younger than its child; both are GNU toolchain pieces by Stallman. The article says he wrote GDB once Emacs was stable, so `emacs` would also work as a parent.
- Project Gutenberg is under ARPANET: the article's history says Hart's 1971 text went onto a computer that was one of the 15 ARPANET nodes and was shared on the network.
- Reddit credits Steve Huffman, Alexis Ohanian and Aaron Swartz, as the article's infobox lists all three founders. The summary does not name who launched it. It sits beside Slashdot under `web-platforms`, not under Slashdot, as no source makes it a descendant.
- WikiWikiWeb is under `web`; `wikipedia` (in `open-source.ts`) was not moved under it, since that node belongs to other work. A human could make it a child.
- Telegram's origin is "Russia / UAE", from the article's "Russian-Emirati".
- Gnutella's summary leaves out the inbox's claim that AOL pulled it a day later, which the article text read did not state.
- The side table entries were placed after `gcc` in `wiki.ts` and `creators.ts`, away from the spots other open branches append to, to lower the chance of merge conflicts.

## Checks

`tsc --noEmit` clean, `vitest run` 226 of 226 passing.
