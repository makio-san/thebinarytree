# Fact-checker, 2026-12-04

Slice: the whole `mobile` branch (Portable and Mobile, `src/data/branches/mobile.ts`, 36 nodes including 5 groups), with its entries in `creators.ts` and `wiki.ts`. Not in the audit log before.

## Method

- Wikipedia titles: the 31 titles the branch uses, plus `Dynabook`, `Psion Organiser`, `Symbian`, `MessagePad`, `Asus Eee PC` and `ThinkPad 700 series`, in one batched `action=query` request (`redirects=1`, disambiguation page prop). All resolve to standard articles and none is a disambiguation page. `Motorola DynaTAC` redirects to `DynaTAC` and `GRiD Compass` to `Grid Compass`, which is fine.
- Facts: the plain text of all 37 articles, one request every 4.5 seconds. Three HTTP 429 responses came back; the script waited for Retry-After each time and carried on. Release dates not in the plain text (BeagleBoard, ESP32, Kindle, Toshiba T1100, Raspberry Pi) were read from the infobox wikitext.
- Tone: no em or en dashes in the branch; every leaf has a summary.
- `tsc --noEmit` passes and `vitest run` passes (188 tests) before each commit.

## Fixed

| Node | Was | Now | Source |
| --- | --- | --- | --- |
| `toshiba-t1100` | "The first mass produced, battery powered, PC compatible laptop, and the start of today's laptop market" | described by Toshiba as the world's first mass-market laptop; specification (4.77 MHz 80C88, 256 KB, floppies, no hard drive, 1,899 dollars); IEEE Milestone 2009 | https://en.wikipedia.org/wiki/Toshiba_T1100 |
| `psion-organiser` | "Counted as the first commercial handheld computer: a programmable diary" | billed as the world's first practical pocket computer; the Organiser II (1986) is counted as the first usable PDA | https://en.wikipedia.org/wiki/Psion_Organiser |
| `psion-series-5` | "made it the best handheld of its time" (opinion) | the sliding keyboard that braces the touch screen, EPOC (later Symbian OS), 18 MHz ARM710, 10 to 20 hours on two AA cells | https://en.wikipedia.org/wiki/Psion_Series_5 |
| `nokia-9000` | "The first serious attempt at the internet in a pocket" | on sale August 1996, one of the earliest smartphones after the IBM Simon, email, fax and a browser over 9.6 kbit/s GSM data | https://en.wikipedia.org/wiki/Nokia_9000_Communicator |
| `ipad` | "the device that actually created the tablet category" | announced 27 January 2010, on sale 3 April; Microsoft's Tablet PC came nine years earlier; three million sold in 80 days | https://en.wikipedia.org/wiki/IPad_(1st_generation), https://en.wikipedia.org/wiki/Dynabook |
| `motorola-dynatac` | "The first handheld mobile phone sold", year 1983 with no other date | year kept at 1983 (unveiled March, FCC approval September); summary now says it went on sale in 1984 for 3,995 dollars | https://en.wikipedia.org/wiki/DynaTAC |
| `nokia-3310` | "over 100 million sold" | 126 million sold | https://en.wikipedia.org/wiki/Nokia_3310 |
| `raspberry-pi` | fact "Over forty million sold" (May 2021 figure) | "Over 75 million sold by March 2026" and "The best-selling British computer since 2015" | https://en.wikipedia.org/wiki/Raspberry_Pi |

## Doubts, not changed

- `motorola-dynatac` weight "a kilogram": the DynaTAC article gives both 28 ounces (790 g) for the unit the FCC accepted and "2.5 pounds (1 kg)" for the 8000X. Left as "About a kilogram".
- `palm-pilot` named "Palm Pilot", year 1996: the first devices (Pilot 1000 and 5000) and Palm OS 1.0 date from March 1996, but the linked article `PalmPilot` is about the second generation, launched 10 March 1997. Either rename the node to "Pilot" or keep 1996 and accept the article mismatch. https://en.wikipedia.org/wiki/PalmPilot, https://en.wikipedia.org/wiki/Palm_OS
- `symbian` year 1998: the Symbian article says Psion Software became Symbian Ltd in June 1998, and also, oddly, that the OS was "developed ... on 5 June 1997 by the Symbian Ltd. consortium". 1998 looks right; the article sentence looks wrong.
- `dynabook` "thin, wireless, touch driven": the Dynabook article does not describe the input or the radio. Kay's 1972 paper should be checked directly before keeping "touch driven". https://en.wikipedia.org/wiki/Dynabook
- `iphone` creators Tony Fadell, Scott Forstall, Jony Ive: not named in the plain text of `IPhone (1st generation)`. Widely reported, but not confirmed here.
- `grid-compass` creator John Ellenby: the Grid Compass article names only Bill Moggridge (design). Ellenby founded GRiD Systems; not confirmed in the article opened.
- `apple-watch` "took the wrist worn computer mainstream": supported in spirit by "quickly became the world's best-selling wearable device", but a factual summary (April 2015, 4.2 million in the first quarter) would read better.
- `htc-dream` "The open platform model took most of the market within a few years": the Symbian article shows Android passing Symbian in Q4 2010; "most of the market" is not stated in what was opened.

## Wikipedia titles worth a look

Several nodes point at a neighbouring article although their own exists: `dynabook` (`Alan Kay`; `Dynabook` exists), `psion-organiser` (`Psion (company)`; `Psion Organiser` exists), `symbian` (`Nokia N8`; `Symbian` exists), `thinkpad-700c` (`ThinkPad`). Not changed, because the titles were probably chosen for their lead images; run `npm run audit:wiki` before switching.

## Process note for a human

The shared checkout at `/Users/esma/Developer/the-binary-tree` was switched back to `main` by another agent while this run was working, and this run's first two commits landed on local `main`. They were cherry-picked onto `agents/fact-checker-2026-12-04` and removed from local `main` with `git reset --keep 3c6325f`, which put local `main` back exactly where it was; nothing was pushed to `main`. The rest of the run used a separate git worktree. Local `main` is still 2 commits ahead of `origin/main` (the portrait finder commits `eea66e6` and `3c6325f` of 2026-12-03 were committed to `main` instead of a branch) and 9 behind; this branch starts from `origin/main` and does not contain them.

## Not checked

The other branches. Next run could take `operating-systems` or `languages`.
