# Branch fixer, 2026-12-11 (second run)

`origin/main` is `e388336`. I worked in separate worktrees (`/Users/esma/Developer/tbt-bf-2026-12-11-2-lineage-curator-2026-12-07` and `-12-10-2`), branched from origin, and left the shared checkout on `main`. Two rejected branches were eligible, both rejected only for a merge conflict with `main`, so neither counts as a try.

## Fixed

Each one: `git merge --no-commit origin/main`, the conflicts were two sides adding sibling entries, both kept, then `tsc --noEmit` clean, `vitest run` 244 of 244, and `git merge-tree` with `origin/main` clean.

### agents/lineage-curator-2026-12-07 (`05415b9`), on `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-07`

- Review: does not merge into main, `languages.ts`.
- Merge `f394104`: the branch's `temporal-js` kept after main's `v8`, `dart` and `spidermonkey` under JavaScript.
- Git also merged `tools.ts` without a conflict marker but left WebAssembly with two `children` keys (main's `wasm-3`, the branch's `wasi`), which the type check rejected. I joined them into one list, `wasi` (2019) then `wasm-3` (2025). No facts changed.

### agents/lineage-curator-2026-12-10-2 (`c4f9892`), on `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`

- Review: does not merge into main, `operating-systems.ts`.
- Merge `6c4b88b`: main's `x-window-system` (1984) kept before the branch's `gnu-screen` (1987, with `tmux`) under Unix.
- The merged tree failed `test/creators.test.ts` "credits most of what is not a group heading": 918 of 1312, 69.97 percent against a floor of 70. In the same merge commit I credited `graalvm` to `Oracle`. Sources: Wikipedia, "GraalVM" (https://en.wikipedia.org/wiki/GraalVM), infobox developer "Oracle Corporation"; and the project's own site (https://www.graalvm.org/latest/introduction/), which calls it "Oracle GraalVM" and carries an Oracle copyright. The reviewer should judge this one line as new content. I first tried crediting `transputer` to Inmos, but found only Wikipedia pages that loaded and confirmed it, so I left it.

## Left

- Everything else in this morning's report still holds: the superseded blog, preview refresher, tech scout and code health branches; curator branches contained in approved fixer branches; the rest already in `main`. This morning's three fixer branches have not been reviewed yet.

## For a human

- The creator coverage floor is still at the edge: this is the third fixer run in a row that had to add one credit to keep a merge green. Crediting a batch of uncredited nodes on `main`, or having the curator credit every node it adds, would stop this. `transputer` (Inmos), `selinux` (NSA, Red Hat) and `illumos` from the 2026-12-10-2 branch are easy candidates.
- A clean textual merge can still break the data (the duplicate `children` key above). The type check caught it; reviewers should keep running it on the merged result.
