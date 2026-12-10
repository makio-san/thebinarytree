branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2
reviewed-head: 95617c334511ef617fac9181c0d59294cd203a1f
verdict: approve

## Reasons

Fixes `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2` (68e2adb), rejected for a conflict in `data-stores.ts`. The earlier rejection was only "does not merge into main"; the content was approved before for the same commits and is not judged again beyond the checks below. Merge 6d475c9 keeps both sides as sibling entries: the branch's `neo4j` beside main's `foundationdb` in data-stores, and the branch's `openapi` beside main's `cbor` under JSON in tools; creators and titles from both sides kept. No node dropped, no fact changed. The tip now merges cleanly into main.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` all passing and `build:demo` succeeds on the tip and again on the tip merged with origin/main c38add4b7ca1b0659502a2c20b32e35d57797158. 240 tests.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Whole diff against main read: the accessibility lineage, Neo4j, Ceph, Tcl, ReactOS, universal hashing, OpenAPI, Tauri, README and index changes for the new lineage, the inbox bookkeeping and reports.
- Facts, opened on Wikipedia today:
  - `tcl`: created in spring 1988 by John Ousterhout at Berkeley. Matches 1988 and the creator.
  - `reactos`: FreeWin95 project around 1996, NT kernel work from February 1998. Matches the summary and 1998.
  - `openapi`: Swagger begun early 2010 by Tony Tam at Wordnik, first release 2011-08-10, OpenAPI Initiative 2015. Matches.
  - `neo4j`: founded 2007 in Sweden by Emil Eifrem, Johan Svensson and Peter Neubauer. Matches.
