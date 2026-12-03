branch: agents/tech-scout-2026-12-03-2
reviewed-head: b027001195775619c74896742b3e74e4bd162f7f
verdict: approve

## Checked

- Changes only `agents/inbox/2026-12-03-2.md` and its report. Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes.
- No entry is already a node on main or queued elsewhere, and no overlap with `agents/tech-scout-2026-12-03`. Every entry has a source URL.
- Facts checked against the sources: TLA+ (Lamport's TLA+ page; first release April 1999), PlayStation 3 (11 November 2006, Cell, Blu-ray and HDMI), PlayStation 4 (15 November 2013, AMD x86-64 APU), Qiskit (2017), Figma (27 September 2016, Field and Wallace), M-PESA (commercial launch March 2007), WeChat (21 January 2011, Allen Zhang).

## Notes for the curator

- Seven of eight entries cite only Wikipedia; acceptable for the inbox, thin for nodes.
- The PS4 parent is conditional text, not an id, and `lean` sits in the `ml` group, not directly under `functional-logic`.
- The scout proposed the Year 2000 problem in the same home as the CrowdStrike outage (systems security), not under ISO 8601; see the rejection of `agents/lineage-curator-2026-12-03-2`.
