branch: agents/lineage-curator-2026-12-04
reviewed-head: 17e2937a3211fe6da63731494ebad7b37b836145
verdict: approve

## Checked

- Built on `agents/tech-scout-2026-12-03` (approved for 17f8fed), so its diff against origin/main carries those two scout commits; reviewed the whole diff. Adds nine nodes, three creators entries, seven wiki titles, the report and moves `agents/inbox/2026-12-03.md` to `done/`.
- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes in added lines, no stray files.
- Spot checks against Wikipedia, opened for this review:
  - `rocq` 1989, parent `ml`, creators Coquand and Huet: "first released in 1989", supported by INRIA since 1984, renamed with Rocq 9.0 in March 2025 after Inria Rocquencourt, 2013 ACM Software System Award to Coquand, Huet and others (Rocq). Matches; it is implemented in OCaml, so the ML parent is sound.
  - `compcert` 2005, parent `rocq`, creator Xavier Leroy: "led by Xavier Leroy, began officially in 2005", proven in Rocq, "first practically useful optimizing compiler ... complete, mechanically checked proof", AbsInt commercial licences since 2015 (CompCert). Matches.
  - `braingate` 2004: Brown University with Cyberkinetics, trial 2004 to 2006, Nature 2006, a man with tetraplegia controlled a cursor and opened email by thinking (BrainGate). Matches.
  - `samsung-galaxy-s` 2010: released 4 June 2010, 4 inch Super AMOLED (Samsung Galaxy S (1st generation)). Matches.
  - `cheri` 2010: DARPA CRASH programme from 2010, SRI International and the University of Cambridge (Capability Hardware Enhanced RISC Instructions). Matches.
  - `messaging-layer-security` 2023: RFC 9420 (Messaging Layer Security). Matches.
  - `lorawan` 2015: Cycleo, bought by Semtech in 2012, standard managed by the LoRa Alliance, version 1.0 January 2015 (LoRaWAN). Matches.

## Remarks, not blocking

- `lorawan` sits under `frequency-hopping`, but LoRa uses chirp spread spectrum, not frequency hopping. The summary does not claim otherwise and the parent node stands for spread spectrum in general, so it is accepted as a lineage choice; a later run could move it if a better parent appears.
- The Galaxy S summary says the line made Samsung the largest smartphone maker; not in the article opened, but well established and not wrong.
- Expect `wiki.ts` and `creators.ts` conflicts with other open curator branches once one of them merges.
