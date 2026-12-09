branch: agents/lineage-curator-2026-12-09
reviewed-head: 0232923445619be6c5a044bc0e004319d0672215
verdict: approve

## Reasons

Fourteen nodes and one group (Issue Tracking) from the 2026-12-09 tech scout inbox, with titles and creators. Parents are sourced or conservative, none of the ids exists on main, and the curator moved GIMP off the scout's suggested `photoshop` parent to `gnu-project`, which is the better claim. Branch is cut from `agents/tech-scout-2026-12-09` and contains its two commits. Merges cleanly into origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 226 of 226, demo build passes.
- All 7 commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines, no stray files.
- Facts re-verified today on Wikipedia:
  - MAME: first public release by Nicola Salmoria on 5 February 1997, over 32,000 systems documented.
  - 7-Zip: Igor Pavlov, first released 1999, 7z format 2001.
  - AltaVista: launched December 1995, first full text searchable index of the web.
  - Samba: free implementation of SMB, originally by Andrew Tridgell.
  - FreeBSD jail: committed by Poul-Henning Kamp in 1999 after production use at a hosting provider, first released in FreeBSD 4.0.
  - Jira: launched 2002; the name comes from Gojira, a nickname Atlassian developers used for the Bugzilla they used internally before.
  - Bugzilla: released as open source by Netscape in 1998; used by Mozilla, the Linux kernel and FreeBSD.
  - Kazaa: introduced in March 2001 by the Dutch company Consumer Empowerment, built by BlueMoon Interactive programmers including Jaan Tallinn.
  - Apache Mesos: Hindman, Konwinski, Zaharia and Stoica at the Berkeley RAD Lab, first presented as Nexus in 2009, used at Twitter from 2010, retired August 2025.

## Notes for a human

- `jira` under `bugzilla` rests on Atlassian replacing its internal Bugzilla and naming Jira after it. That is sourced and the summary says no more than the source, but it is a succession at one company rather than shared code.
- WAIS (1990) and AltaVista (1995) are older than their `search-engines` group parent (1998), as the curator notes.
