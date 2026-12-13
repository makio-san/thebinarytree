# Fact-checker, 2026-12-11

Slice: the whole `personal` branch (Personal Computers, `src/data/branches/personal.ts`, 62 nodes including 6 groups), with its entries in `creators.ts` and `wiki.ts`. Not in the audit log before.

## Method

- Wikipedia titles: the 61 distinct titles the branch uses, in two batched `action=query` requests (`redirects=1`, disambiguation page prop). All resolve to standard articles and none is a disambiguation page. Five are redirects that land on the right article (`PC-9800 series` to `PC-98`, `IBM Personal Computer/AT` to `IBM Personal Computer AT`, `Sinclair ZX81` to `ZX81`, `Sinclair ZX80` to `ZX80`, `IBM Personal System/2` to `IBM PS/2`).
- Facts: the plain text of 59 articles (every non-group node plus `Micral`, `Symbolics`, `Spreadsheet` and `Commodore VIC-20`), one request every 6 seconds. No HTTP 429.
- Tone: no em or en dashes in the branch, no marketing words found; every leaf has a summary.
- `tsc --noEmit` passes and `vitest run` passes (244 tests) before each commit.
- Worked in its own worktree, `/Users/esma/Developer/tbt-fact-checker-2026-12-11`, branched from `origin/main` (e597e2b), so the shared checkout was not switched.

## Fixed

| Node | Was | Now | Source |
| --- | --- | --- | --- |
| `kenbak-1` | "with around 40 sold" | "only 44 were sold" | https://en.wikipedia.org/wiki/Kenbak-1 |
| `commodore-64` | fact "Estimates run from 12 to 17 million units"; summary "The best selling single computer model in history" | "12.5 to 17 million"; "Listed by Guinness World Records as the best selling desktop computer model of all time" | https://en.wikipedia.org/wiki/Commodore_64 |
| `visicalc` | "The first spreadsheet." (LANPAR and mainframe spreadsheets came earlier) | "The first spreadsheet program for personal computers." | https://en.wikipedia.org/wiki/VisiCalc |
| `zx80` | "The first computer sold under 100 pounds" | "Advertised as the first personal computer under 100 pounds: 79.95 as a kit, 99.95 assembled" | https://en.wikipedia.org/wiki/ZX80 |
| `acorn-archimedes` | "The first desktop computer with an ARM processor, and the fastest home machine of its day" (neither claim in the source) | ARM2 machine of June 1987, "described at launch as the first RISC computer cheap enough for home use" | https://en.wikipedia.org/wiki/Acorn_Archimedes |
| `compaq-portable` | "produced the first legal clone" | one of the first IBM compatible PCs, after the Columbia Data Products MPC 1600 of 1982 (the first, also with a clean room BIOS); IBM never challenged it in court | https://en.wikipedia.org/wiki/Compaq_Portable, https://en.wikipedia.org/wiki/IBM_PC_compatible |

## Doubts, not changed

- `symbolics-lisp-machine` creators Russell Noftsker and Tom Knight: the Symbolics article names Noftsker and Robert P. Adams as co-founders and does not mention Knight; the Lisp machine article credits Knight, with Richard Greenblatt, for the MIT CONS machine that Symbolics' LM-2 (1981) descends from. Knight may belong as a designer, but not on the evidence read here. The node's title is the generic `Lisp machine` although `Symbolics` exists. https://en.wikipedia.org/wiki/Symbolics, https://en.wikipedia.org/wiki/Lisp_machine
- `amiga-500` creator George Robbins: the Amiga 500 article does not name him or any designer. https://en.wikipedia.org/wiki/Amiga_500
- `pc-clone` year 1986: no source ties the PC compatibles to 1986; the first compatible, the Columbia MPC 1600, came out in June 1982 and Compaq shipped in March 1983. Either pick a dated event or explain the year. https://en.wikipedia.org/wiki/IBM_PC_compatible
- `trs-80` "Distribution alone made it the best seller of its first year": the article says it was the best selling PC line until 1982 and credits Radio Shack's thousands of stores, but "alone" is stronger than the source. https://en.wikipedia.org/wiki/TRS-80
- `lilith` "built it between 1978 and 1980": the article says the project began in 1977. https://en.wikipedia.org/wiki/Lilith_(computer)
- `uefi` "first machines ran EFI 1.02 in 2000", `sgi-iris` year 1984 and `ibm-pc-5150` "built in a year" were not confirmed in the text read this run (the UEFI article dates Intel's work from 1998 and hand-over in July 2005; the Silicon Graphics article dates the company to November 1981 but not the first IRIS). Likely right; check before relying on them.

## Confirmed

Micral N (1973, first non-kit microprocessor PC, Intel 8008), Xerox Alto (about 2,000 built), Lilith (AMD 2901, several hundred by 1984), Ceres (1987, NS32000, Oberon), Bravo (14 September 1974), Microsoft Word (Multi-Tool Word for Xenix, 25 October 1983), Xerox Star (1981), Altair 8800 (Popular Electronics, January 1975), Altair BASIC (Microsoft's first product, Davidoff), IMSAI 8080 (CP/M licence led other makers to follow), Apple I (about 200), Apple II (1977 to November 1993), Lotus 1-2-3 (26 January 1983), Excel (begun 1983, Mac 1985, outsold 1-2-3 by the early 1990s), Apple III (Wendell Sander, 1980), Lisa (9,995 dollars), Macintosh 128K (9 inch, 128 KB, 68000), FireWire (Apple 1986, Sony and Panasonic), Macintosh II (Dhuey, Berkeley, 1987), PowerBook 100 (palm rest, 1991), iMac G3 (1998, no floppy, USB), PageMaker (1985, Adobe 1994, InDesign), NeXT Computer (1988, first web server), PET (1977 trinity, Peddle), VIC-20 (first computer to sell one million), Atari 400/800 (1979), Atari ST (Shivji, built in MIDI), ZX81 (over 1.5 million), ZX Spectrum (1982, Dickinson, Altwasser), BBC Micro (December 1981, ARM development), MSX (1983, Nishi), Amstrad CPC (1984, sold with a monitor), PC-98 (1982, dominant in Japan), IBM PC (12 August 1981, Lowe and Estridge, 8088), PC XT (8 March 1983, hard drive), PC/AT (August 1984, 80286), PS/2 (1987, proprietary MCA, VGA stayed), Sun-1 (May 1982, Bechtolsheim, Stanford).

## Wikipedia titles worth a look

`micral-n` points at `Intel 8008` although `Micral` exists, and `symbolics-lisp-machine` at `Lisp machine` although `Symbolics` exists. Not changed, because the titles may have been chosen for their lead images; run `npm run audit:wiki` before switching.
