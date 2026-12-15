branch: agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 7c5a15280aae920ab0b9c90aa0ab176e77d2926b
verdict: approve

## Original rejection and how it is dealt with

`agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` at 958d391 was approved for its content, then rejected by `release-reviewer-2026-12-14` for one reason: it did not merge into main (conflicts in `src/data/creators.ts` and `src/data/wiki.ts`). The fixer merged origin/main 7dd5cae into it (92d892d) and added its report. The branch now merges cleanly into origin/main.

I compared the branch's own changes under `src/` before and after: the sorted set of added and removed lines in `git diff` against the merge base is identical at 958d391 and at this tip, so the merge resolved the tables without changing content. No key appears twice (the tests also enforce this).

## Checks

All commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Checked in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green (271 of 271, creator ratio test included), demo build passes. `git merge-tree --write-tree origin/main` merges cleanly against origin/main 7dd5cae48c8ccbcb404242c6e88d96c1be35933c.

## Whole diff against main, facts spot checked (Wikipedia, opened today)

The diff is the geographic information systems lineage, Ed25519, Mathlib, Tandem NonStop and structured concurrency, their creators and titles, inbox files moved to `done/`, and reports.

- OpenStreetMap: Steve Coast founded it in 2004 while at University College London. Matches.
- Ed25519 (EdDSA article): Bernstein, Duif, Lange, Schwabe and Yang; first published 26 September 2011. Matches.
- Tandem NonStop: Tandem founded in 1974 in Cupertino by Treybig, Green, Katzman and Loustaunou; first system shipped to Citibank in May 1976. Matches.
