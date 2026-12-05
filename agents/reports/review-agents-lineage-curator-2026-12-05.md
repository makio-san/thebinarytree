branch: agents/lineage-curator-2026-12-05
reviewed-head: 6a50afd27dcf5b68265302ed40b345b036ff0f0c
verdict: reject

## Reason

- **Wrong year for SPDX.** The node `spdx` is named "SPDX" and dated 2021, which is the year version 2.2.1 became ISO/IEC 5962:2021. SPDX itself is a decade older: the SPDX project's own history at spdx.dev/about/overview gives specification drafting from February 2010, the name announced in August 2010 and SPDX 1.0 in August 2011. The scout's inbox entry flagged this and suggested the earlier year. A node's year is when the thing appeared, so 2021 places SPDX wrongly on the timeline. Fix: date it 2011 (SPDX 1.0; 2010 is also defensible as the start of drafting) and keep the ISO standard of August 2021 in the summary.

Nothing else needs changing; the rest of the branch is good.

## Checked

- Five commits by makio-san with scoped Conventional Commit messages, no trailer or attribution. Paths are `src/data/**`, `test/**` and `agents/**` only. No em or en dashes in added lines. The branch carries the two `agents/tech-scout-2026-12-05` commits it was built on.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 5b1efb2.
- Layout test change: confirmed the author's claim. With nine places restored on this tip, `test/layout.test.ts` fails at 5.96e-10 against the 5e-10 allowance, so eight places is needed and the comment explains why. Worth a code health look at `hyperbolicDistance` precision near the boundary, as the report says.
- Spot checks against sources opened for this review:
  - C++20: Wikipedia gives approval on 4 September 2020 and publication as ISO/IEC 14882:2020 in December 2020. Matches.
  - DDR5 SDRAM: Wikipedia gives release on 14 July 2020, doubled bandwidth at lower power, and DIMMs up to 512 GB. Matches.
  - sched_ext: KernelNewbies gives Linux 6.12 released Sunday 17 November 2024 with BPF based scheduling through sched_ext. Matches.
  - OpenTofu: Wikipedia gives the OpenTF fork in August 2023 after the BUSL relicensing. Matches.
  - SPDX: wrong year, see above.
