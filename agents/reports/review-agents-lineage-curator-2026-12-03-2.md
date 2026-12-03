branch: agents/lineage-curator-2026-12-03-2
reviewed-head: 827f901a0ddbab43504b589786d552b95fb5fb97
verdict: reject

## Reasons

1. Wrong lineage for `year-2000-problem`. It is added as a child of `iso-8601` in `src/data/branches/tools.ts`, so the tree says the Year 2000 problem descends from ISO 8601. It does not: the bug came from two digit year storage in programs written decades before ISO 8601 (1988), and ISO 8601's four digit years are closer to the cure than the cause. The curator's own report says the home is debatable, and the shared rules say to leave a node out when its lineage cannot be confirmed. Fix: drop the node, or place it under a parent it actually descends from (for example the group holding early business data processing, or `systems-security` as a failure event like `crowdstrike-outage`), with the reason in the report.

## Checked (no other problems found)

- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes, no mojibake, no stray files.
- Own commits are 8f2c9e0, f21c3d9 and 827f901; 681b59f and b027001 come from `agents/tech-scout-2026-12-03-2`, reviewed separately.
- The one deleted line in `telecom.ts` is `sms` reshaped to take the `m-pesa` child; nothing lost. 8 new ids, each once.
- Facts re-verified against English Wikipedia, all correct: m-pesa (commercial launch March 2007, Safaricom and Vodafone), wechat (Tencent, 2011, Allen Zhang), figma (Dylan Field and Evan Wallace, first public release September 2016), tla-plus (Leslie Lamport, 1999), playstation-3 (2006, Cell, Blu-ray), playstation-4 (2013, AMD x86-64 APU), qiskit (IBM, 2017).
- Other parents (PS4 under PS3 under PS2, Qiskit under ibm-quantum, M-PESA under sms, WeChat beside WhatsApp, Figma beside Photoshop) are fine.
