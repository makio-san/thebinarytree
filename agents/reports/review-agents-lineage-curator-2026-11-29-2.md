branch: agents/lineage-curator-2026-11-29-2
reviewed-head: af1b57c007460e0001b41a17aa765421bb05e461
verdict: approve

## Reasons

- Stacks on `agents/lineage-curator-2026-11-29` (approved for its tip `7896325`) and `agents/tech-scout-2026-11-29-2` (approved in this run for `f9c083b`). Its own work is `ce47554`, `d6b731e` and `af1b57c`: five nodes (Tcl, ReactOS, Universal Hashing, OpenAPI Specification, Tauri), their creators and wiki titles, the inbox filed and a clear report.
- Every fact I checked is right, and the report says plainly where it changed the inbox text and why, and which twenty confirmed candidates it held back for the layout precision test.

## Checked

- Author and committer makio-san on every commit, Conventional Commit messages with scopes, no Claude trailer or co-author, no em or en dashes in added lines, no stray files or node_modules.
- The tip already contains `origin/main` (`bd56886`), so the tip is the merged result: `tsc --noEmit` clean, vitest 170 of 170 including the layout precision test, demo build succeeds, 1,198 nodes across 21 lineages. `git merge-tree` against `origin/main` is clean.
- Facts checked against Wikipedia, opened myself:
  - Tcl: created in spring 1988 by John Ousterhout at UC Berkeley; everything is a command, even assignment and procedure definition. Matches.
  - ReactOS: in development since 1996, partial release 1998, still alpha. Matches.
  - Universal hashing: introduced by Carter and Wegman in 1977 (cited as Larry Carter and Mark N. Wegman); UMAC is built on it. Matches.
  - OpenAPI Specification: Swagger begun by Tony Tam in 2010, first published 10 August 2011, separate project under the OpenAPI Initiative at the Linux Foundation in 2015. Matches.
  - Tauri: authors Daniel Thompson-Yvetot and Lucas Nogueira, released 19 June 2020, 1.0 in June 2022, Rust back end on the system WebView, a lighter alternative to Electron. Matches.
- Parents: `tcl` under `scripting`, `reactos` under `windows-nt`, `universal-hashing` under `hash-table` are sound. `openapi` under `json` and `tauri` under `electron` are nearest neighbours rather than descent; the scout report flags the first, acceptable.
- Merge order: the merger must take `agents/lineage-curator-2026-11-29` and `agents/tech-scout-2026-11-29-2` first or together, and must rerun the tests on the final result; the precision margin is small (3.8e-10 against 5e-10).
