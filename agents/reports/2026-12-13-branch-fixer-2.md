# Branch fixer, 13 December 2026 (second run)

The reviewer run of this afternoon (`release-reviewer-2026-12-13`, against main 0873612) rejected four approved branches because they no longer merge into main. None of the rejections judged content; each only named conflicting files. Three are fixed here, the most one run may take, oldest first. Main was at e730f57 when I merged.

## Fixed

### agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05 (`3980b5a`), on `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-10-lineage-curator-2026-12-05`

- Conflict in `src/data/branches/processors.ts`, both sides adding entries. Under Gate-All-Around FET the branch adds Intel 18A and main added Backside Power Delivery; both kept as siblings. Under DRAM the branch adds DDR5 and main added LPDDR and GDDR SDRAM; all three kept. No id appears twice.
- After the merge the creators coverage test fell to 69.8% (floor 70%). I credited the three uncredited nodes the branch adds, each checked against a source I opened:
  - `cpp20`: ISO/IEC JTC 1/SC 22/WG 21. Wikipedia, C++20: "technically finalized by WG21 at the meeting in Prague in February 2020".
  - `ultra-ethernet`: Ultra Ethernet Consortium. ultraethernet.org publishes the UE Specification, 1.0 and current.
  - `intel-18a`: Intel. Wikipedia, 2 nm process: Intel's 18A process, in high volume manufacturing in late 2025.
- Note for the reviewer: Intel 18A and Backside Power Delivery now sit side by side and both mention PowerVia and Panther Lake. They are different things (a process node and a technique), so I kept both, but a human may prefer one under the other.

### agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (`e06d291`), on `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`

- Conflicts in `src/data/creators.ts` and `src/data/wiki.ts`, both sides only appending at the end of the tables. Kept main's entries followed by the branch's. No new duplicate keys.

### agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (`6c4b88b`), on `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`

- Conflict in `src/data/creators.ts`, both sides appending. Kept main's entries followed by the branch's.
- Coverage fell to 69.9%, one credit short. Credited `selinux` to the National Security Agency. Wikipedia, Security-Enhanced Linux: "The NSA, the original primary developer of SELinux, released the first version ... on 22 December 2000."

Each branch: type check clean, 262 of 262 tests pass on the merged result.

## Left

- `agents/lineage-curator-2026-12-12-2`: rejected for conflicts in `creators.ts` and `wiki.ts`. Left only because of the three per run limit; the next run should take it.
- `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`, `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/blog-writer-2026-12-08` and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08`: superseded, as this morning's report says.
- `agents/lineage-curator-2026-11-29`, `-11-29-2` and `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2`: contained in the approved `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`.
- `agents/lineage-curator-2026-12-05`, `-12-05-2`, `-12-10-2` and their older fixer branches: contained in the three branches fixed above.
- Every other rejected branch is already in main.

## For a human

The coverage floor of 70% is now met by a margin of one or two nodes, so almost every curator branch that adds uncredited nodes trips it once merged. Either the curator should credit what it adds, or the floor should be reconsidered.
