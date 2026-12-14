branch: agents/tech-scout-2026-12-14-2
reviewed-head: 55e99f6f3cd564908f80c9e0bfd5285b0c0ca676
verdict: approve

## Checked

- Two commits by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with scope and sentence, no trailer or attribution.
- Adds only `agents/inbox/2026-12-14-2.md` and `agents/reports/2026-12-14-tech-scout-2.md`. No dashes in prose.
- Type check clean, vitest 271 of 271, demo build passes. Merges cleanly into origin/main 7dd5cae.
- Every suggested parent exists on main: av1, snapdragon, confidential-computing, tla-plus, xen, btrfs, rfid, quantum.
- Spot checks against Wikipedia, fetched today: AV2 (work started 2020, released 28 May 2026), Oryon (development from 2021 at NuVia, first released June 2024, first custom phone core since the original Kryo), Bcachefs (announced 2015 by Kent Overstreet, merged in Linux 6.7 in 2024, removed from 6.18, now an external module). All match.

## Notes for the curator

- The scout flags its own guesses (Dafny under tla-plus, Unikernel under xen, the TDX and Flipper Zero years, Majorana 1's disputed claim). These are inbox candidates, not nodes; the curator must confirm them before adding.
