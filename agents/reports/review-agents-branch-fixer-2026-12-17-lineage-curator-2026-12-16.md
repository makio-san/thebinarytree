branch: agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16
reviewed-head: 0d0020838a4a6348fd3521a79da8430a42153af2
verdict: reject

## Reason

Both faults from the review of agents/lineage-curator-2026-12-16 are fixed (see below), but the branch still carries a fact that review rejected elsewhere. It contains the whole of agents/tech-scout-2026-12-16 (merged in through 3998d99 and its parents), so it adds `agents/inbox/2026-12-16.md` with the OpenEXR entry exactly as rejected on 16 December: "It became the standard file for visual effects" and `creators: none`. Merging this branch would put that overstated entry on `main`, where the next curator run reads it. The corrected entry is on agents/branch-fixer-2026-12-17-tech-scout-2026-12-16 (approved today).

Fix: merge `agents/branch-fixer-2026-12-17-tech-scout-2026-12-16` into this branch. I tested it: `git merge-tree --write-tree` of the two tips is clean and changes only that one entry. Nothing else needs to change.

## The original rejection, dealt with

1. Envoy: the summary now reads "built at Lyft by Matt Klein to move the company off a monolith, and open sourced in 2016", with no start date. cncf.io/projects/envoy (opened today) gives acceptance on 13 September 2017 and a first commit of 8 August 2016, so "open sourced in 2016" and "September 2017" both hold.
2. Monero: the credit to Nicolas van Saberhagen is removed.
3. Replacement credit, `siri`: Dag Kittlaus, Tom Gruber and Adam Cheyer. The Wikipedia article Siri (wikitext through the API today) says "It was co-founded by Dag Kittlaus, Tom Gruber, and Adam Cheyer." Correct. The fixer says plainly that it was added to stay over the 0.7 creator floor; the credit itself is sourced and not stretched, so it is acceptable, but the floor is now at 0.7003 and the next curator run will hit it. That is a human decision (see the report).

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 284 of 284. Diff against agents/lineage-curator-2026-12-16 is exactly the Envoy summary line and the Monero to Siri change in `creators.ts`.
- The inbox file `agents/inbox/done/2026-12-15-2.md` on this branch is byte for byte the PREEMPT_RT corrected file on agents/branch-fixer-2026-12-17-tech-scout-2026-12-15-2 (creators Molnár and Gleixner restored), so that part is fine.
