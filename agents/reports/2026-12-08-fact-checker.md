# Fact-checker, 2026-12-08

Slice: the whole `peripherals` branch (Input, Output, and Storage, `src/data/branches/peripherals.ts`, 46 nodes including 6 groups), with its entries in `creators.ts` and `wiki.ts`. Not in the audit log before.

## Method

- Wikipedia titles: the 43 titles the branch uses, in two batched `action=query` requests (`redirects=1`, disambiguation page prop). All resolve to standard articles and none is a disambiguation page. `Cathode-ray tube` redirects to `Cathode ray tube`, which is fine.
- Facts: the lead sections of 40 articles in batches of 20, then the plain text of 31 articles one at a time. One HTTP 429 came back; the script stopped, waited past Retry-After (10 s) and carried on at one request every 7 seconds.
- Tone: no em or en dashes in the branch, no marketing words found; every leaf has a summary.
- `tsc --noEmit` passes and `vitest run` passes (221 tests) before each commit.

## Fixed

| Node | Was | Now | Source |
| --- | --- | --- | --- |
| `teletype` | year 1930 (the year AT&T bought Teletype Corporation) | year 1908, the first working Morkrum Printing Telegraph; summary adds the first commercial line, Boston to New York, in 1910 | https://en.wikipedia.org/wiki/Teleprinter, https://en.wikipedia.org/wiki/Teletype_Corporation |
| `command-line` | year 1964 (Pouzin's RUNCOM and the shell) | year 1961: CTSS "introduced the first true command-line interpreter"; matches the `ctss` node | https://en.wikipedia.org/wiki/Command-line_interface |
| `hard-disk` | fact "Fifty 24 inch platters for 5 MB" | "Fifty 24 inch platters for 5 million characters" (6-bit characters, 3.75 MB, as the summary already says) | https://en.wikipedia.org/wiki/IBM_350 |
| `floppy-3-5` | "A hard shell and 1.44 MB" for a 1982 node | 720 KB double sided at first, 1.44 MB from 1986 (first shipped then; IBM PS/2 in 1987) | https://en.wikipedia.org/wiki/Floppy_disk |

## Doubts, not changed

- `ssd` year 2007: the SSD article gives the StorageTek STC 4305 (1978) as an early semiconductor drive and SanDisk's 20 MB flash SSD for IBM laptops in 1991; the first flash SSD PC was the Sony Vaio UX90 in 2006. Nothing in it marks 2007. https://en.wikipedia.org/wiki/Solid-state_drive
- `trackpad` year 1994: the Touchpad article has the Xerox 860 (1980), Apollo (1982) and the Gavilan SC laptop (1983) before Cirque's GlidePoint and the PowerBook 500 in 1994, "the first widely available touchpad". Either move the year or say in the summary that 1994 is when it became common. https://en.wikipedia.org/wiki/Touchpad
- `multi-touch` year 1984: the Multi-touch article puts CERN's capacitive multi-touch screen at 1972 and 1976 and Toronto's at 1982; 1984 is when Bell Labs and CMU had working prototypes. https://en.wikipedia.org/wiki/Multi-touch
- `optical-mouse` year 1999: first demonstrated by Lyon and Kirsch in December 1980; 1999 is Microsoft's IntelliMouse, when it reached the mass market. The summary could say both. https://en.wikipedia.org/wiki/Optical_mouse
- `usb-power-delivery` "finished in July 2012 with up to 100 watts": the body of USB hardware describes rev. 1 profiles up to 20 V 5 A (100 W), but its own lead says PD 1.0 provided up to 60 W and 100 W came with PD 2.0 in 2013. Sources disagree inside one article; check the USB-IF spec history. https://en.wikipedia.org/wiki/USB_hardware
- `pci` year 1992: the PCI article's plain text says work began at Intel around 1990 and gives no release date for PCI 1.0; 1992 is likely right (infobox) but was not confirmed in text read this run. https://en.wikipedia.org/wiki/Peripheral_Component_Interconnect
- `hard-disk` "the size of two refrigerators": the IBM 350 cabinet is 150 by 170 by 74 cm and weighed over a ton. A loose comparison; replacing it with the dimensions would be more exact. https://en.wikipedia.org/wiki/IBM_350
- `punched-tape` year 1940: no source gives 1940. The Punched tape article has telegraph use from 1842 and computer input in the 1950s and 1960s. https://en.wikipedia.org/wiki/Punched_tape
- `crt-display` year 1951 with creator Karl Ferdinand Braun (1897): the year stands for the CRT as a computer display (Whirlwind), the creator for the tube itself. Consistent with the summary but mixed; a human should decide which the node is about.

## Confirmed

Light pen (Whirlwind, about 1951 to 1955), mouse (Engelbart and English, 1964), touch screen (E. A. Johnson, 1965, Malvern), barcode (first UPC scan 26 June 1974, Wrigley's gum), LCD, laser printer (Starkweather, PARC, 1971), PostScript, magnetic tape, RAMAC (3.75 MB, 3,200 dollars a month), Winchester (IBM 3340, 1973, Kenneth Haughton), floppy (IBM 1971, Shugart and Noble), FAT (Marc McDonald, 1977, Standalone Disk BASIC), CD-ROM (Yellow Book 1983, first drive July 1985, 650 MB), DVD (November 1996, 4.7 GB), USB flash drive (late 2000), NVM Express (1.0 on 1 March 2011, Amber Huffman), RAID (Patterson, Gibson, Katz, 1988 paper), drum memory (Tauschek, 1932), Memex (1945), NLS, WIMP (Alto, 1973), hypertext (Nelson, 1965), HyperCard (11 August 1987, Atkinson and Winkler), PCI Express (1.0a in 2003), CXL (1.0 on 11 March 2019, nine founders), UCIe (1.0 on 2 March 2022, 4.0 on 12 November 2026), USB (January 1996, seven companies), USB4 (2019, 20/40/80 Gbit/s).

## Wikipedia titles worth a look

`nls` points at `Douglas Engelbart` although `NLS (computer system)` exists, and `raid` points at `Disk array` although `RAID` exists. Not changed, because the titles were probably chosen for their lead images; run `npm run audit:wiki` before switching.

## Process note for a human

The main checkout at `/Users/esma/Developer/the-binary-tree` was on `agents/web-reader-2026-12-08` when this run started, so this run worked in its own worktree, `/Users/esma/Developer/tbt-fact-checker-2026-12-08`, branched from `origin/main` (b8e3b9b), and did not switch the shared checkout.
