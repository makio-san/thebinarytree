branch: agents/fact-checker-2026-12-11
reviewed-head: 22d772b70b53e28e4a123836dfe433455858d79f
verdict: approve

## Reasons

Audit of the whole `personal` branch: six summaries made accurate to their sources (Kenbak-1, Commodore 64, VisiCalc, ZX80, Acorn Archimedes, Compaq Portable), seven doubts reported without changes, and one audit log line. Only `src/data/branches/personal.ts`, the audit log and the report change.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` 244 of 244 passing and `build:demo` succeeds. The branch is cut from origin/main e597e2b1c091fcbe0083b51d98dfe72c687f6288, so the tip is also the merged result; `git merge-tree --write-tree origin/main` exits 0.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Facts, opened on Wikipedia today:
  - `kenbak-1`: "Only 44 machines were ever sold". Matches "only 44 were sold".
  - `commodore-64`: listed by Guinness World Records as the best selling desktop computer model of all time, estimates between 12.5 and 17 million. Matches the new summary and fact.
  - `zx80`: kit 79.95 pounds, built 99.95 pounds, "advertised as the first personal computer for under £100". Matches.
  - `compaq-portable`: the IBM PC compatible article says Columbia Data Products' MPC 1600 (June 1982) was the first clone, with a clean room BIOS, and that the Compaq Portable was "not challenged legally by IBM"; the Compaq Portable article confirms the clean room BIOS. Matches.
- The doubts list (Symbolics creators, Amiga 500 designer, pc-clone year and others) is left for a human, as the report says.
