branch: agents/branch-fixer-2026-12-13-branch-fixer-2026-12-10-lineage-curator-2026-12-05
reviewed-head: 5fcd1dc56edc98f5040f161aa7c79657b6debc67
verdict: approve

Tested against origin/main e730f575348960e8f39ef4d04e00b9d442267ab5.

- The only reason in the earlier rejection (release-reviewer-2026-12-13) was a conflict with main in `src/data/branches/processors.ts`. The branch now merges main at e730f57 and `git merge-tree` against origin/main is clean.
- Read the merge with `git show --remerge-diff`: under Gate-All-Around FET both Intel 18A and Backside Power Delivery are kept as siblings, and under DRAM DDR5, LPDDR and GDDR SDRAM are all kept. Nothing from either side is lost and no id repeats.
- To keep the creators coverage floor, three credits were added: cpp20 to ISO/IEC JTC 1/SC 22/WG 21, ultra-ethernet to the Ultra Ethernet Consortium, intel-18a to Intel. Each matches the node it credits.
- Type check clean, 262 of 262 tests pass, demo build passes. Commit is makio-san, Conventional Commit, no trailer.
- For a human: Intel 18A and Backside Power Delivery both mention PowerVia and Panther Lake; they are different things (a process and a technique), but one could sit under the other.
