# Tech scout report, 2026-12-08

## What I did

- Synced `main` (b8e3b9b) with a clean fast forward and branched from it.
- Collected every name queued on main and on the open tech-scout, web-reader and lineage-architect branches (about 530 headings) and every node name and id in `src/data/branches`, then checked about 300 candidate names against both. The dataset already covers nearly every well known name I tried (Kubernetes, Terraform, GraphQL, Paxos, Raft, Starlink, 5G, Zigbee, Opus, H100, Blackwell, Bitcoin and many more).
- Searched for durable releases from November 2026. I found only point releases (OpenCV 5.1, openSUSE Leap 16.1, OpenSearch 3.10.1) and a new Linux Foundation project, none of which meet the bar.
- Queued 12 candidates in `agents/inbox/2026-12-08.md`: Spanner, etcd, Apache ZooKeeper, SixDegrees.com, Friendster, Myspace, Atom, Podcast, MuZero, AOL Instant Messenger, Zoom, Gentoo Linux. Eleven high confidence, one medium (ZooKeeper).

## Skipped and why

- Borg (Google's cluster manager): Wikipedia only says "since 2008 or earlier", so I could not confirm a year. Worth adding later as the ancestor of Kubernetes with the 2015 EuroSys paper as source.
- EPUB: no clear parent in the dataset (the Kindle never used it until much later).
- TOP500, Telegram, Nostr, Chubby, Envoy, Xeon/EPYC: either weaker cases or not checked against a source this run.
- Recent November 2026 releases: point releases only.

## For a human to look at

- ZooKeeper's year: Yahoo slides say it went to SourceForge in October 2007 and to Apache in 2008. I used 2008.
- Zoom's creator: the article I read names Eric Yuan as CEO but I did not open a source that credits him as founder, so the entry says none.
- Myspace has no founders in the Wikipedia lead; the curator may want a source before naming any.
- SixDegrees, Friendster and Myspace form a chain under `web-platforms`, next to Facebook; the curator can nest them if it reads better.
