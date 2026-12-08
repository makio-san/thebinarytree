branch: agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04
reviewed-head: 95a529bf00e5e14eff7631382c8183abf8c0138d
verdict: approve

## Original rejection and how it is dealt with

`agents/lineage-curator-2026-12-04` was rejected only because it no longer merged into main (`creators.ts`, `wiki.ts`). The fixer merged origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268 into it (95a529b). `git show --remerge-diff` shows both sides kept: main's Standard ML and Miranda and the branch's Rocq with CompCert as siblings in the ML family, and both sides' creators and titles (including main's `tla-plus`). The branch now merges cleanly into origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268.

## Facts checked

- `messaging-layer-security`: RFC 9420 header lists Barnes, Beurdouche, Robert, Millican, Omara and Cohn-Gordon.
- `wasi`: Wikipedia "WebAssembly", WASI section: "designed by Mozilla".
- `braingate`: Wikipedia "BrainGate": developed at Brown University with Cyberkinetics.
- `rocq`: infobox authors include Thierry Coquand and Gérard Huet. `compcert`: author Xavier Leroy, released 2005, developer AbsInt.

## Checked and fine

- Type check, 226 of 226 tests and the demo build pass in a throwaway worktree.
- All commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes; only data, inbox and report files changed.
