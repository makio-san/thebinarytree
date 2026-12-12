branch: agents/branch-fixer-2026-12-12-lineage-curator-2026-12-11-2
reviewed-head: f04166f270f1e9ab84f77dd17f9f8c5b9b181bcf
verdict: approve

## What changed

Merges origin/main 738695f into `agents/lineage-curator-2026-12-11-2` (45fcccd), whose tip was approved on 2026-12-11 and then rejected on 2026-12-12 for one reason only: it no longer merged into main (conflict in `src/data/branches/networks.ts`). Adds the fixer report.

## The rejection reason is dealt with

- The merge commit 6a38621 resolves `networks.ts` by keeping the branch's `tcpdump` (1988) and main's `wireshark` (1998) as siblings under the network tools group. Each id appears once.
- The data lines this branch adds against main are line for line the same as the approved tip added against its base (`git diff` of `src/` compared, identical). No facts changed and nothing from main was dropped.
- The branch now merges cleanly into origin/main 738695f.

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green (253 of 253, including the creator ratio test), demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 738695f5aeb6c2f170a5b4133ae1e14b6184921f. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

## Facts spot checked (sources opened today)

- Snort: created by Martin Roesch in 1998, Sourcefire, Cisco bought Sourcefire in 2013 (Wikipedia: Snort (software)). Correct.
- strace: written for SunOS by Paul Kranenburg in 1991, published early in 1992 (Wikipedia: Strace). Correct.
- LabVIEW: National Instruments, version 1.0 in October 1986 for the Macintosh only, language called G (Wikipedia: LabVIEW). Correct.
