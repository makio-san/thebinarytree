# Release reviewer, 27 December 2026 (run 2)

Reviewed against `origin/main` `015c63a502a4722ac031c2aa6a20fd6237871783`. All branch checkouts, type checks, test suites, and demo builds ran in a throwaway worktree outside the main checkout and removed afterwards.

## New reviews

- `agents/blog-writer-2026-12-27` (`6323c75a53a29682c23bf6b6905955debd18b217`): `approve`. Tree update post covering the 73 new nodes (`1569` to `1642`) and blockchain fact-checker fixes since 17 December. All 41 `node:<id>` links, counts, years, creators, and summaries verified against `src/data/` on `origin/main`; 472 body words; 15 test files (308 tests), `tsc --noEmit`, and `npm run build:demo` pass.
- `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`): `approve`. Cleanly merges `origin/main` (`015c63a`) and resolves the `operating-systems.ts` conflict under `windows-nt` (`win32` + `reactos`), preserving all 23 added nodes (the `accessibility` lineage plus `ceph`, `neo4j`, `universal-hashing`, `tcl`, `reactos`, `openapi`, and `tauri`) and all `origin/main` entries. All 18 new Wikipedia titles verified via the English Wikipedia API; 7 nodes spot-checked against primary/Wikipedia sources; 15 test files (304 tests), `tsc --noEmit`, and `npm run build:demo` pass.

## Approved branch that stopped merging

- `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a09465f782904a16161f24f56fa1748ccacc4`): `reject` with single reason `does not merge into main` (conflicts in `src/data/branches/machines.ts`, `src/data/creators.ts`, and `src/data/wiki.ts` against `origin/main` `015c63a502a4722ac031c2aa6a20fd6237871783`). Content was not judged again, so `branch-fixer` can merge `main` into it.

## Skipped

- Still approved for its current tip and merging cleanly into `origin/main` (`git merge-tree --write-tree` exit 0): `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`).
- The remaining 20 unmerged work branches on `origin/agents/*` already carry a current `verdict: reject` review for their exact tip SHA.

## For a human

- Policy mismatch blocking top-level lineages at merge time: `.claude/agents/lineage-curator.md` instructs the curator to update any `README.md` sentence stating the lineage count when adding a new top-level lineage, whereas `.claude/agents/release-merger.md` Gate 3 restricts data branches to `src/data/**`, `test/**`, and `agents/**` (excluding `README.md`). As a result, all three approved top-level lineage branches (`accessibility` on `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`, `bioinformatics` on `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`, and `gis` once re-merged with `main`) will be skipped by `release-merger` Gate 3 until a human either merges them or allows `README.md` lineage-count edits in `release-merger.md`.
