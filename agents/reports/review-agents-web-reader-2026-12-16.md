branch: agents/web-reader-2026-12-16
reviewed-head: 642fdd5bf586a440871a9c618fcbbbeabe7be374
verdict: approve

## Reasons

The branch adds only `agents/inbox/2026-12-16-web-reader.md` and its report, both allowed paths. There is no reading list, and the report says why: one piece qualified (openpilot 1.0, comma.ai, 15 December) and four are needed. The last list on main is dated 15 December, as the report says.

The one inbox entry, openpilot, has a primary source besides the post (Wikipedia Openpilot) and its facts hold: George Hotz as author and comma.ai as developer, open sourced on 30 November 2016, an add-on device that steers and controls speed, a first version shown in December 2015; 1.0 published 15 December 2026 on blog.comma.ai with steering, gas and brakes from one end to end model. Parent mobile-robots exists, next to tesla-autopilot, and openpilot is not yet in the tree.

## Notes, not blocking

- The report says it read 16 feeds; `agents/sources.md` lists 18, and the Wikipedia "on this day" feed is not mentioned among the skips.
- The commit message says "candidates found in the reading list"; it is one candidate and there is no list.
- `creators: George Hotz, comma.ai` mixes a person and a company; the curator should credit Hotz and leave the company to the summary.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main 9d3f8c75c4741b08214196f4cc1da04ff93102c4 (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 284 of 284.
