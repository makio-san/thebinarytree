branch: agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08
reviewed-head: 747252bb750f6d2838ddb8546a62438b19a319e4
verdict: approve

## Reasons

Every reason in the rejection of `agents/lineage-curator-2026-12-08` (`1c3d004`) is dealt with:

1. `l4` now sits under `mach`, which reached main; the merge of main brings it in. The L4 microkernel family article says L4 answered the poor performance of earlier microkernels and was 20 times faster than Mach.
2. `zoom` is gone from the branch (no id, creator or title left).
3. `aim` is no longer a child of `icq`; it sits beside ICQ in the online services group with no lineage claimed.
4. `spanner` is gone, so main's `newsql` is the only node opening "Spanner (database)".

The tech scout inbox for 2026-12-08 carried on this branch was corrected to match (Spanner and Zoom dropped, AIM beside ICQ, ZooKeeper noted as running Zab). The merge of main resolves `languages.ts` by keeping `v8` beside main's `dart` and `spidermonkey`. Merges cleanly into origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 226 of 226, demo build passes.
- All 10 commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines, no stray files.
- Facts re-verified today on Wikipedia: L4 by Jochen Liedtke in hand coded i386 assembly in 1993, about 20 times faster than Mach; Gentoo Linux 1.0 released 31 March 2002, created by Daniel Robbins, Portage modelled after a stint on FreeBSD; V8 released 2 September 2008 with Chrome, lead developer Lars Bak, used by Node.js; etcd used by Kubernetes.
