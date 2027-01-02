branch: agents/tech-scout-2027-01-01-2
reviewed-head: 98d0a969053f963945d6830af97b1acb9ace3d67
verdict: reject

## Reasons

1. **Missing live Wikipedia title and omitted paper co-author on `Zanzibar`** (`agents/inbox/2027-01-01-2.md` lines 71-80): marks `Zanzibar` as `wikipedia: none` despite the live standalone English Wikipedia article `Google Zanzibar` (page 80500167), and lists `creators: Ruoming Pang, Mike Burrows`, omitting second author `Ramón Cáceres` on the cited 2019 USENIX ATC paper (*"Zanzibar: Google's Consistent, Global Authorization System"*).
2. **Missing live Wikipedia title on `dbt`** (`agents/inbox/2027-01-01-2.md` lines 82-91): marks `dbt` as `wikipedia: none` despite the live standalone English Wikipedia article `Data build tool` (page 68112151, linked from the `DBT` disambiguation page).

All fourteen cited source URLs return HTTP 200, and the remaining candidate years, parent IDs, creators, and summaries (`NATS`, `FlatBuffers`, `JSON Schema`, `WebCodecs`, `ROS 2`, `MuJoCo`, `Pulumi`, and `libSQL`) were verified against primary sources and Wikipedia.

## Checked

- Both commits ahead of `origin/main` (`4b84f8c411739547c454ddee820b2953164a3525` and `98d0a969053f963945d6830af97b1acb9ace3d67`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `98d0a96`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (323 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/tech-scout-2027-01-01-2` exits 0 (`91477e6a7c5aeeaf1dc50b78650759c25010ea27`).
- Note for `branch-fixer`: **do not open a separate fixer branch for this scout branch**. `agents/lineage-curator-2027-01-01-2` (`c50633d4de65a3f423d03fced2247435fa2a8dff`) already builds directly on top of `98d0a969053f963945d6830af97b1acb9ace3d67`, curates all ten entries into `src/data/` (fixing `zanzibar` with `Google Zanzibar` and `Ramón Cáceres`), archives `agents/inbox/2027-01-01-2.md` to `agents/inbox/done/2027-01-01-2.md`, and is approved in this same review run; once `release-merger` merges `agents/lineage-curator-2027-01-01-2`, `98d0a969` will be contained in `origin/main`.
