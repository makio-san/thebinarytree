# Tech scout report, 2026-12-07

## What I did

- Synced `main` in the shared checkout (it was up to date with origin at 811e4d9; `git pull --ff-only origin main` printed "Cannot fast-forward to multiple branches", which looks like a pull config quirk, but `main` and `origin/main` were the same commit). Worked in a separate worktree, `/Users/esma/Developer/tbt-tech-scout-2026-12-07`, so other agents' branch switches cannot touch this run.
- Dumped all 1,226 nodes by running `flatten()` from `src/data/index.ts`, and collected about 510 candidate names already queued in `agents/inbox/` on `main` (including `done/`) and on every open agent branch.
- Checked about 180 names against both lists. The queue is close to saturated: most well known systems, formats and protocols are already in or queued.
- Searched for new releases since the last run. Python 3.15 (9 October 2026), PostgreSQL 19 (19 November 2026) and Linux 7.0 (12 April 2026) all shipped, but the dataset tracks projects rather than versions, so I did not queue them.
- Queued 10 candidates in `agents/inbox/2026-12-07.md`: Archie, XMPP, Gnutella, V8, Gecko, Safari, Deflate, OpenType, Metal, Matplotlib. Nine high confidence, one medium (Deflate's year).

## Skipped and why

- HEVC: already in the dataset as `h265`.
- etcd: announced June 2013, but its parent would be Raft (2014) or Kubernetes (2014), both younger; left out rather than place it badly.
- Python 3.15, PostgreSQL 19, Linux 7.0: version releases of nodes already in the tree.
- Other free names (ZeroMQ, TOML, Consul, Vault, GTK, Win32, SpiderMonkey, JavaScriptCore, Servo, Lynx, SciPy) were weaker or need sources I did not open this run; they are fair game for a later run.

## For a human to look at

- Parent ids were taken from the dumped node list: `search-engines`, `icq`, `napster`, `javascript`, `netscape`, `webkit`, `zip`, `truetype`, `opengl`, `python`.
- Archie (1990) would sit under the `search-engines` group, whose own year is 1998. The curator may prefer a different home.
- Twelve tech scout branches from 2026-12-01 to 2026-12-06 are still open on origin, so the backlog is large; fewer scout runs a day may be enough.
