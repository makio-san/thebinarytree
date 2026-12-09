# Tech scout report, 2026-12-09

## What I did

- Synced `main` (7d98a9d) with a clean fast forward. No `agents/tech-scout-2026-12-09` existed on origin, so this run uses the plain name and works in a separate worktree branched from `origin/main`.
- Collected every heading queued on main (open and done inbox files) and in the diffs of every open agent branch (about 556 names), plus every node in `src/data/branches`, and checked about 190 candidate names against them, including short names and ids (that check caught RCS, which is already in the tree as `rcs`, and HEVC, which is in as H.265).
- Read the facts through the Wikipedia API: one batched request of 13 titles, one of 7, then single requests for article bodies, 5 seconds apart. No 429s.
- Queued 14 candidates in `agents/inbox/2026-12-09.md`: Hacker News, 7-Zip, AltaVista, Baidu, FreeBSD jail, MAME, GIMP, Apache Mesos, Bugzilla, Jira, Samba, Kazaa, LibreSSL, WAIS. Eleven high confidence, three medium (GIMP and Bugzilla for the parent only, Mesos for the parent and the author list).

## Skipped and why

- Perforce: the `Perforce Helix Core` article did not resolve, and the company article gives no product year or creator.
- Andrew File System: the article gives no first year in what I read.
- CORBA (1.0 in October 1991): sourced, but the tree has no RPC or distributed objects node to hang it from.
- RCS, HEVC, Solaris Zones: already in the tree or queued.
- New releases this month: nothing durable beyond point releases found in earlier runs this week; I did not repeat that search.

## For a human to look at

- Bugzilla and Jira have no natural home; a small "Issue tracking" group under `tools` would hold both.
- WAIS (and Archie, queued earlier) would give `search-engines` a pre-web start; its own year (1998) then reads oddly against children from 1990.
- Kazaa is the ancestor of Skype in people and code; the curator may want to cross-reference it in the Skype summary.
