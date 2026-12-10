# Branch fixer, 2026-12-10, second run

`origin/main` is `c38add4`. I worked in separate worktrees (`/Users/esma/Developer/tbt-bf-2026-12-10-2-a`, `-b`, `-c`), branched from origin, and did not touch the shared checkout. Of the six branches the morning run left for the next run, all were still rejected only for a merge conflict with `main`, so none counts as a try. The run cap is three; I took the three carrying the oldest curator work.

## Fixed

Each one: `git merge --no-commit origin/main`, every conflict was two sides adding sibling entries, both kept, no node id or Wikipedia key repeats that `main` does not already have, then `tsc --noEmit` clean, `vitest run` 240 of 240, and `git merge-tree` with `origin/main` clean.

### agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (`68e2adb`), on `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`

- Review: does not merge into main, `data-stores.ts`. Against today's main `tools.ts` conflicted too.
- Merge `6d475c9`: the branch's `neo4j` (2007) kept before main's `foundationdb` (2013) after Elasticsearch; the branch's `openapi` (2011) kept before main's `cbor` (2013) under JSON. No facts changed.

### agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04 (`95a529b`), on `agents/branch-fixer-2026-12-10-lineage-curator-2026-12-04`

- Review: does not merge into main, `peripherals.ts`.
- Merge `427ec0b`: main's `trackball` kept after Barcode, the branch's `braingate` after it at the end of the input group. No facts changed.

### agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05 (`7f48d8a`), on `agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05`

- Review: does not merge into main, `wiki.ts`.
- Merge `3980b5a`: the branch's five Wikipedia titles (`cpp20`, `intel-18a`, `ddr5`, `opentofu`, `spdx`) and main's thirteen all kept.
- The merged tree failed `test/creators.test.ts` "credits most of what is not a group heading": 900 of 1287 nodes credited, 69.93 percent against a floor of 70. In the same merge commit I credited `rva23` to `RISC-V International`, the body that ratified the profile on 21 October 2024, which the node's summary already says. Sources: the RISC-V International announcement (https://riscv.org/blog/risc-v-announces-ratification-of-the-rva23-profile-standard/) and The Register, 2024-10-23 (https://www.theregister.com/2024/10/23/rva23_profile_ratified/). This follows the `ddr5: ['JEDEC']` credit the 2026-12-09 run added for the same reason. The reviewer should judge this one line as new content.

## Left

- Run cap of three reached. Still rejected for a merge conflict only, for the next run: `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (against today's main: `security.ts`, `creators.ts`, `wiki.ts`), `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06` (`mobile.ts`), `agents/lineage-curator-2026-12-07` (`languages.ts`).
- `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` and `agents/blog-writer-2026-12-08`: superseded by a later blog branch, as the review says.
- `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.
- All other rejected branches are in `main` already, gone from origin, or contained in a later fixer branch that is not itself rejected (the morning run's `2026-12-10-lineage-curator-2026-11-21` and `-11-30-2`, and today's three).

## For a human

- The creator coverage floor sits right at the edge (900.9 credits needed of 1287), so every merge of uncredited nodes can now turn `main` red. Crediting a batch of uncredited nodes on `main`, or having the curator credit every node it adds, would stop fixers adding one credit per merge.
- Approved data branches keep going stale against `main`; three conflict-only branches are still waiting.
