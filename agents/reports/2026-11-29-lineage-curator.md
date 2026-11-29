# Lineage curator, 2026-11-29

Branch `agents/lineage-curator-2026-11-29`, built on the unmerged `agents/tech-scout-2026-11-29` so its inbox could be read, with the approved but unmerged `agents/lineage-curator-2026-11-28-2` merged in so the two data runs stack instead of conflicting in `wiki.ts` and `creators.ts`. 18 nodes added (1,175 to 1,193 on the stacked base): a new top level lineage of 16 (the branch, four groups and eleven nodes; the architect's file calls it fifteen entries) and two scout entries. Type check clean and all 165 tests pass, including the layout precision test.

## Inbox files

- `2026-11-28-lineages.md` (lineage architect): every entry added as `src/data/branches/accessibility.ts`, moved to `done/`.
- `2026-11-29.md`: Neo4j and Ceph added and moved to `done/2026-11-29.md`. Tcl, FreeDOS and Haiku confirmed but held back (see below), with a `queued:` note. The other ten were not reached and stay in the inbox for the next run.
- Left alone, as in earlier runs: `2026-11-21.md`, `2026-11-24.md`, `2026-11-25-2.md`, `2026-11-25-web-reader.md`, `2026-11-26-2.md`, `2026-11-27-2.md` (handled on waiting curator or fixer branches), `2026-11-23.md` (Minecraft, no honest parent), `2026-11-27.md` and `2026-11-28.md` (remainders with skip notes).

## Added

Sources: one batched Wikipedia request for the full wikitext of 16 articles, and one for the intros of Mac OS X Tiger, iPhone 3GS and Jim Hall, five seconds apart. Both returned 200, no 429. Every stored title resolves directly, with no redirect.

| Node | Parent | Year |
| --- | --- | --- |
| `accessibility` | root (new lineage) | group |
| `access-reading-speech` | `accessibility` | group |
| `optacon` | `access-reading-speech` | 1971 |
| `kurzweil-reading-machine` | `access-reading-speech` | 1976 |
| `dectalk` | `access-reading-speech` | 1983 |
| `access-deaf-text` | `accessibility` | group |
| `tty-tdd` | `access-deaf-text` | 1964 |
| `closed-captioning` | `access-deaf-text` | 1980 |
| `screen-readers` | `accessibility` | group |
| `ibm-screen-reader` | `screen-readers` | 1984 |
| `jaws` | `screen-readers` | 1989 |
| `voiceover` | `screen-readers` | 2005 |
| `nvda` | `screen-readers` | 2006 |
| `web-accessibility` | `accessibility` | group |
| `wcag-1` | `web-accessibility` | 1999 |
| `wcag-2` | `wcag-1` | 2008 |
| `neo4j` | `nosql` group | 2007 |
| `ceph` | `google-file-system` | 2006 |

The new lineage is imported in `src/data/index.ts` after the web platform. The root fact now reads "Twenty-one main lineages", and the README dataset sentence says twenty-one and names accessibility technology. Titles and creators are in new sections at the end of `WIKI_TITLES` and `CREATORS`. No portraits touched.

## Changes from the inbox

- JAWS and NVDA: placed directly in the `screen-readers` group, not under IBM Screen Reader and JAWS. The architect's own notes say neither article shows code descent, only that each answered the one before.
- JAWS: Rex Skipper added as co-author of the original code (the article says Henter and Skipper wrote it); the summary names MS-DOS and WebAIM's 2026 survey, which is what the article cites.
- VoiceOver: "April 2005" and "June 2009" reduced to the years, taken from the Tiger and iPhone 3GS articles; the sliding finger claim dropped, since the VoiceOver article describes it for the trackpad, not the phone.
- Optacon: "vibrating" dropped from the pins, not in the text I opened.
- TTY: the teleprinters came from the Department of Defense and junkyards, as the article says, rather than "old military teleprinters".
- Neo4j: "helped popularize the term graph database" kept out of the summary in favour of the founding in Sweden (2007) and version 1.0 (2010); GQL kept. Origin Sweden.
- Ceph: the kernel fact made exact (client merged into Linux 2.6.34 in 2010) and the November 2006 OSDI debut kept.
- No creators entry for VoiceOver, closed captioning, WCAG or the groups: the articles credit Apple, PBS and the W3C, not people.

## Queued, not skipped

- Tcl, FreeDOS and Haiku: confirmed (Tcl 1988 by John Ousterhout at Berkeley; FreeDOS begun by Jim Hall in 1994, first stable 2006; Haiku begun as OpenBeOS by Michael Phipps in 2001, first released February 2002). Each one, alone or together, turns the layout precision test red, so they wait in the inbox with a `queued:` note.

## For a human

- The layout precision test (`toBeCloseTo(1.1, 9)` in `test/layout.test.ts`, so a tolerance of 5e-10) now decides which nodes a data run can take, not the sources. On the stacked base the worst link (`intel-sgx`, depth 15 in the x86 chain) was already at 3.3e-10. The accessibility lineage alone gave 7.6e-10 at every one of the 21 positions in the root list; Tcl alone 1.5e-9; FreeDOS and Haiku 6.2e-10; dummy leaves under `arm-cortex-a`, `hadoop` or `mapreduce` made it worse. Only Neo4j and Ceph helped (2.8e-10), and with them the lineage fits at 4.6e-10. The error behaves like rounding noise near the edge of the ball, not like a layout problem. This needs a `code-health` look (a looser or relative tolerance, or better numerics in `hyperbolicDistance`) before the next data run, or almost nothing more will fit.
- Because of that margin, this branch may turn red when merged with any other waiting data branch. It stacks on `agents/lineage-curator-2026-11-28-2` and `agents/tech-scout-2026-11-29`: merge those first; if the curator branch is rejected, this one needs a rebuild.
- `ibm-screen-reader`, `tty-tdd` and the WCAG nodes share article titles with their groups (`Screen reader`, `Telecommunications device for the deaf`, `Web Content Accessibility Guidelines`); the Kurzweil Reading Machine uses `Ray Kurzweil`, since the machine has no article of its own.
