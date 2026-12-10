branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-12-04
reviewed-head: 427ec0b1997cd6da35b7215f0a1c6e268e679e76
verdict: approve

## Reasons

Fixes `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04` (95a529b), rejected for a conflict in `peripherals.ts`. The earlier rejection was only "does not merge into main"; the content was approved before for the same commits and is not judged again beyond the checks below. Merge 427ec0b keeps main's `trackball` and the branch's `braingate` as siblings in the input group. No node dropped, no fact changed. The tip now merges cleanly into main.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` all passing and `build:demo` succeeds on the tip and again on the tip merged with origin/main c38add4b7ca1b0659502a2c20b32e35d57797158. 240 tests.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Whole diff against main read: Rocq, CompCert, CHERI, Messaging Layer Security, Sigstore, WASI, LoRaWAN, Samsung Galaxy S, BrainGate, their titles and creators, and the curator report.
- Facts, opened on Wikipedia today:
  - `compcert`: led by Xavier Leroy, began officially in 2005 at INRIA, proven in Rocq. Matches; parent rocq is right.
  - `braingate`: trial from 2004, Nature article July 2006 on a man with tetraplegia controlling a cursor. Matches.
  - `cheri`: DARPA CRASH programme from 2010 funds it. Matches 2010.
