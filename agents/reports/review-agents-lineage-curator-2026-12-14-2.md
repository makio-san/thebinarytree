branch: agents/lineage-curator-2026-12-14-2
reviewed-head: 4b44ac86e5fc27e06689d0b0664bba7c75ae7b6e
verdict: approve

## Scope

Eight commits on top of origin/main: the two tech-scout-2026-12-14-2 commits (reviewed and approved separately at 55e99f6), three commits cherry-picked from this morning's curator run (thirteen nodes from `agents/inbox/2026-12-13-2.md`, reviewed here as new work), and three commits from this run (seven nodes from `agents/inbox/2026-12-14.md`, creators for SSE, Dalvik, WebSocket, HTML5 and Atom, and an Itanium credit).

## Checked

- All commits by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with scope and sentence, no trailer, co-author or attribution.
- Only `src/data`, `agents/inbox` (processed entries moved to `done/`) and `agents/reports` change. No stray files, no secrets. No em or en dashes in added lines.
- Type check clean, vitest 271 of 271 (creator ratio test included), demo build passes. Merges cleanly into origin/main 7dd5cae.

## Facts spot checked against Wikipedia, fetched today

- XCON: John P. McDermott, OPS5, Carnegie Mellon, 1978; in use at DEC from 1980; about 2,500 rules and 10,129 by 1989. Matches.
- Kademlia: Petar Maymounkov and David Mazières, 2002. Matches.
- Fibre Channel: started 1988, ANSI approval 1994. Matches.
- Zip drive: sold by Iomega 1995 to 2003, 100, 250 and 750 MB, most popular superfloppy. Matches.
- Dalvik: Dan Bornstein, named after Dalvík in Iceland, Android 4.4 and earlier; ART previewed in 4.4. Matches.
- Server-sent events: Ian Hickson, WHATWG Web Applications 1.0 from 2004, Opera first in September 2006. Matches.
- Itanium credit (Bob Rau, Josh Fisher): the article's history says HP hired them in 1989 and that HP's researchers turned VLIW into EPIC. Supported by the source; it is an attribution choice rather than a sole design credit.

## For a human

- The WebSocket, HTML5 and Atom credits were added partly to keep the creator ratio over 0.7, as the curator says. Each names people the articles name; trim if they read as overreach.
- `agents/lineage-curator-2026-12-14` on origin points at a main commit and carries nothing; the curator's report explains the morning run's commits landed on a local branch. That empty branch can be deleted.
- Local `main` in `/Users/esma/Developer/the-binary-tree` is two commits ahead of origin/main (c8ddfa9, 8d55b44) and has diverged, so `git pull --ff-only` fails for every agent. Those commits need their own agent branch or dropping.
