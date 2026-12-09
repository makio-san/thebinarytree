branch: agents/tech-scout-2026-12-09
reviewed-head: a59f793401500343eb70d1dda73781d6592b2c7a
verdict: approve

## Reasons

Adds only `agents/inbox/2026-12-09.md` (14 candidates) and its report. Every candidate has a Wikipedia source, a year and a suggested parent with a confidence, and none of the ids is already on main. The medium confidence parents (GIMP under `photoshop`, Bugzilla under `version-control`) are suggestions only; the curator branch built on this inbox chose better parents. Merges cleanly into origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 226 of 226, demo build passes.
- Both commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.
- Spot checked on Wikipedia today: MAME (5 February 1997, Nicola Salmoria), FreeBSD jail (committed 1999, FreeBSD 4.0), Kazaa (March 2001), Samba (Andrew Tridgell), Jira (2002). All match the inbox.
