branch: agents/tech-scout-2026-12-08
reviewed-head: 9920062b075290b64fba72fcbb1ff49b3e81bc57
verdict: reject

## Reasons

The inbox proposes parents that its own sources do not support, and one candidate is already in the tree.

1. Zoom with parent `skype`: the cited source, Wikipedia "Zoom (software)", does not mention Skype. No lineage is shown.
2. AOL Instant Messenger with parent `icq`: AIM launched in May 1997 as AOL's own product; AOL only bought ICQ in 1998 (the entry's own summary says so). AIM is not a descendant of ICQ.
3. Spanner: main already has the `newsql` node mapped to the Wikipedia article "Spanner (database)", with a Spanner summary. The entry says nothing here is in the tree, which is not so.

Fix: give Zoom and AIM a sourced parent or drop them, and drop Spanner or say how it differs from `newsql`. Note also for ZooKeeper that it runs Zab, not Paxos (the entry is marked medium and the curator kept the summary neutral; acceptable, but say so in the entry).

## Checked and fine

- Adds only `agents/inbox/2026-12-08.md` and its report. Type check, 221 of 221 tests, the demo build pass; merges cleanly into origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. Commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes.
- Every entry has a source. Confirmed on Wikipedia today: L4 (Liedtke, 1993), AIM (May 1997, OSCAR, shut 15 December 2017), Myspace (1 August 2003), Zoom (beta August 2012).
