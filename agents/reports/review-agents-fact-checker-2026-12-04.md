branch: agents/fact-checker-2026-12-04
reviewed-head: 73e4475779096e801b5897f830a4d8736e4394ee
verdict: approve

## Checked

- Changes only `src/data/branches/mobile.ts` (eight summaries or facts), `agents/reports/audit-log.md` and its report. Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes in added lines.
- Every change replaces an opinion or an unsourced first with what the source says, which is the right direction.
- Spot checks against Wikipedia, opened for this review:
  - `nokia-3310`: "126 million units sold worldwide" (Nokia 3310). Matches.
  - `raspberry-pi`: "best-selling British computer of all time" from 2015, "As of March 2026, over 75 million units had been sold" (Raspberry Pi). Matches both facts.
  - `motorola-dynatac`: FCC approval 21 September 1983, "priced at US$3,995 in 1984, its commercial release year" (DynaTAC). Matches.
  - `ipad`: announced 27 January 2010, Wi-Fi model released 3 April 2010, 3 million sold in the first 80 days (IPad (1st generation)). Matches.
  - `toshiba-t1100`: "the world's first mass-market laptop computer" as described by Toshiba, 4.77 MHz 80C88, 256 KB, floppies and no hard drive, US$1,899 (Toshiba T1100). Matches.
- The doubts listed in the report (Palm Pilot year, Dynabook "touch driven", Grid Compass creator, iPhone creators) were left unchanged, which is correct; a human or a later fact-checker run should settle them.

## Note

The report records that this run's first commits landed on local `main` in the shared checkout and were moved off with `git reset --keep`. Nothing reached origin; origin/main is untouched.
