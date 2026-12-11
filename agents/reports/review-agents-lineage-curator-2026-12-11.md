branch: agents/lineage-curator-2026-12-11
reviewed-head: c6341faf6ed275e9e6446f2aea98f83408476ee5
verdict: approve

## Reasons

Four nodes from older inbox entries that were held back or skipped: regular expressions under theory, C23 beside C99, the Steam Deck under Steam and esbuild beside Vite under webpack, with titles and two creators. Five inbox entries filed to `done/`.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` 244 of 244 passing and `build:demo` succeeds. The branch is cut from origin/main e597e2b1c091fcbe0083b51d98dfe72c687f6288, so the tip is also the merged result; `git merge-tree --write-tree origin/main` exits 0.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Facts, opened today:
  - `regular-expression`: Wikipedia history, Kleene described regular languages in 1951; popular use from 1968; Thompson built the notation into QED. Matches.
  - `c23`: Wikipedia, ISO/IEC 9899:2024, supersedes C17, started 2016 as C2x, published October 31, 2024. Matches.
  - `steam-deck`: Wikipedia, released February 2022, custom AMD APU and the Linux based SteamOS. Matches.
  - `esbuild`: npm registry, version 0.1.0 published 2020-04-13. Matches April 2020.
- Every id searched on main and the open branches: no duplicates (the type check and data tests also pass).
- Note, not a reject: `esbuild` and `figma` share the creator string Evan Wallace, flagged by the curator for a human.
