# Tech scout report, 2026-12-11

## What I did

- Synced `main`. No `agents/tech-scout-2026-12-11` branch existed on origin, so this is the first run of the day. Worked in a separate worktree branched from `origin/main`.
- Built a corpus from every branch file, every inbox file on `main` (open and done) and the inbox and data diffs of every open scout, web-reader, lineage-architect and curator branch, then checked about 330 technology names against it. About 65 came out missing.
- Verified the strongest of them through the Wikipedia API: one batched request for intros (12 titles) and one for infobox source (11 titles), 5 seconds apart. No 429s.
- Queued 8 entries in `agents/inbox/2026-12-11.md`: Modbus, CAN bus, Microsoft PowerPoint, GNU Octave, Mesa, Squeak, SPDY, JSON Web Token. Seven high confidence, one medium (CAN bus year).
- Searched for durable releases this month: only point releases (Python 3.14.11). Nothing queued from it.

## Skipped and why

- Frame Relay, HTTP Strict Transport Security, Andrew File System: the pages I opened gave no first year in the lead or infobox.
- Asynchronous Transfer Mode: sourced as a late 1980s standard but no single year; no clear parent besides `x-25`.
- Varnish, ZeroMQ, Envoy, Lustre, LabVIEW, SketchUp, Xamarin, FileMaker, Zoom, XSLT and other names the check flagged: not verified this run, or no clear parent node.

## For a human to look at

- Modbus and CAN bus both go under the `buses` group in `peripherals.ts`, which today holds computer buses; the curator may prefer a fieldbus subgroup if more industrial protocols follow.
- CAN bus uses the 1983 design date from the infobox; production chips came later.
- PowerPoint hangs from `macintosh` because it first shipped there; there is no office software node in the tree yet.
- SPDY sits under `http-1-1`; the curator may cross-reference `http-2`, which descends from it.
- The live status script timed out reaching GitHub (`spawnSync gh ETIMEDOUT`) at the start of the run.
