# Fact-checker, 2026-12-01

Slice: the whole `processors` branch (Components and Processors, `src/data/branches/processors.ts`, 73 nodes including 7 groups), with its entries in `creators.ts` and `wiki.ts`. Not in the audit log before.

## Method

- Wikipedia titles: all 71 distinct titles used by the branch in two batched `action=query` requests (`redirects=1`, disambiguation page prop). All resolve to standard articles and none is a disambiguation page. `Intel 80386`, `Intel 80486`, `AMD Am386` and `Motorola DragonBall` redirect (to `I386`, `I486`, `Am386`, `DragonBall (microcontroller)`), which is fine.
- Facts: the plain text of 81 articles (the 71 titles plus `IBM 801`, `Berkeley RISC`, `Intel 1103`, `Zen (first generation)`, `Intel Core (microarchitecture)`, `Nehalem (microarchitecture)`, `Opteron`, `Jack Kilby`, `EDSAC`), one request every 4.5 seconds. One HTTP 429 came back; the script waited for Retry-After and carried on.
- Tone: no em or en dashes in the branch; every leaf has a summary.
- `tsc --noEmit` passes and `vitest run` passes (179 tests), before each commit.

## Fixed

| Node | Was | Now | Source |
| --- | --- | --- | --- |
| `tradic` | "The first fully transistorised computer: 700 transistors, 100 watts" | Bell Labs, for the US Air Force, 1954, 684 transistors and over 10,000 germanium diodes; the "first fully transistorised" claim is disputed because a vacuum tube supply powered its 1 MHz clock. The 100 watts figure is not in the source and was dropped | https://en.wikipedia.org/wiki/TRADIC |
| `dram` | "The Intel 1103 held a bit in one transistor and one capacitor" | Dennard invented the one transistor cell at IBM in 1966; the 1103 (October 1970) used Honeywell's three transistor cell; it replaced core in many machines | https://en.wikipedia.org/wiki/Dynamic_random-access_memory, https://en.wikipedia.org/wiki/Intel_1103 |
| `flash-memory` | year 1984 with no other date | summary says Masuoka invented it at Toshiba in 1980, NOR presented 1984, NAND 1987 | https://en.wikipedia.org/wiki/Flash_memory |
| `intel-8008` | "The first 8 bit microprocessor" | an early 8 bit microprocessor, April 1972, architecture by Computer Terminal Corporation for the Datapoint 2200 | https://en.wikipedia.org/wiki/Intel_8008 |
| `intel-core-i` | memory controller and graphics moved inside the processor (year 2008) | memory controller with Nehalem, November 2008; graphics in the package January 2010 (Clarkdale, Arrandale); on the die with Sandy Bridge, 2011 | https://en.wikipedia.org/wiki/Intel_Core, https://en.wikipedia.org/wiki/Nehalem_(microarchitecture) |
| `wdc-65c816` | year 1983 | year 1984; summary says finished March 1984, full release 1985, modified in the SNES | https://en.wikipedia.org/wiki/WDC_65C816 |
| `zilog-z80` | fact "Some variants are still in production" | "In production until 2024, 48 years after release" | https://en.wikipedia.org/wiki/Zilog_Z80 |
| `tms1000` | "The first microcontroller" | first high volume, general purpose commercial microcontroller; its designers built the TMS1802NC in 1971 | https://en.wikipedia.org/wiki/Texas_Instruments_TMS1000 |
| `arm7tdmi` | "The core that made the mobile phone possible. Billions were produced" | added Thumb; ran the Nokia 6110, the first ARM powered GSM phone, and later Nokias; Game Boy Advance | https://en.wikipedia.org/wiki/ARM7 |
| `arm-cortex-a` | "Most processors in the world today are from this line" (not in the source; the ARM7 article points to Cortex-M as the embedded line) | ARM's application processor family, ARMv7-A Cortex-A8 to ARMv9 cores | https://en.wikipedia.org/wiki/ARM_Cortex-A |
| `amd-zen` | "A chiplet approach" for the 2017 node | AMD's return to the high end, Ryzen March 2017, Epyc June 2017; chiplets from Zen 2 in 2019 | https://en.wikipedia.org/wiki/Ryzen, https://en.wikipedia.org/wiki/Zen_(first_generation) |

## Doubts, not changed

- `arm6` year 1991: the ARM architecture family article says the ARM6 was "first released in early 1992". ARM Ltd was founded in 1990 and design work was in 1991, so the year may stand for the design; a human should decide which date the node uses.
- `intel-4004` fact "ENIAC-class throughput, palm sized": not in the Intel 4004 article. It is a common comparison from Intel's own material; source it or drop it.
- `apple-m1` fact "5 nanometre process": the M1 article's plain text does not mention the process node (likely in the infobox). Probably right; check.
- `core-memory` year 1951: the article gives Forrester's principal patent without a date, the first core memory on Whirlwind in summer 1953, and core predominant 1955 to 1975. 1951 likely refers to Forrester's patent filing; a human could decide between 1951 and 1953.
- `pentium` creator Vinod Dham: not named in the Pentium article opened.
- `intel-8086` creators: the article credits the architecture mainly to Stephen Morse, "with some help from Bruce Ravenel"; McKevitt and Bayliss led the hardware team. The current list is defensible but incomplete.
- `delay-line-memory` "EDSAC began work with 16 of them": the EDSAC article gives two batteries of 512 words each, the second from 1952, but not the tank count.
- `athlon` "desktop leadership changed hands for the first time": the article says Athlon was the fastest x86 chip from August 1999 to January 2002 and quotes the LA Times saying AMD had "historically trailed" Intel. "For the first time" is not stated.

## Wikipedia titles worth a look

Several nodes point at a neighbouring article although their own exists: `ibm-801` (`IBM RT PC`; `IBM 801` exists), `berkeley-risc` (`David Patterson (computer scientist)`; `Berkeley RISC` exists), `power` (`IBM RS/6000`), `arm1` (`ARM architecture family`), `arm2` (`Acorn Archimedes`), `arm6` (`Apple Newton`), `amd-zen` (`Ryzen`; `Zen (first generation)` exists), and `intel-core-i` shares `Intel Core` with `intel-core`. Not changed, because the titles may have been chosen for their lead images; run `npm run audit:wiki` before switching.

## Not checked

The other branches. Next run could take `operating-systems` or `languages`.
