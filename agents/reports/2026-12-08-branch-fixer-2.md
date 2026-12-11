# Branch fixer, 2026-12-08 (second run)

`origin/main` is `d50820a`. Every rejected tip on origin still matches its `reviewed-head`. The three branches this morning's run fixed have all been approved since. New rejections since then: `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05` (conflict), `agents/lineage-curator-2026-12-08` and `agents/tech-scout-2026-12-08` (wrong parents). I worked in separate worktrees under `/Users/esma/Developer/bf-wt`, branched from origin, and did not touch the shared checkout.

## Fixed (merge of main after a conflict, oldest first, three per run)

In all three, resolving the conflict alone left the tree red. Main sits at 794 credited of 1133 nodes (0.7008) and `test/creators.test.ts` wants more than 0.7, so any branch that adds a few nodes without creators drops below it once merged. I credited just enough of each branch's own new nodes to bring it back over the line, each from a source I opened, and named them in the merge commit. Nothing else changed.

### agents/lineage-curator-2026-12-01-2 (`a2d4f66`), on `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2`

- Review: does not merge into main; conflicts in `security.ts`, `creators.ts`, `wiki.ts` (main has since also touched `languages.ts`).
- Change (`255474b`): `elm` is kept beside main's `agda` under `haskell`, and `ml-dsa` beside main's `ml-kem` under `post-quantum` (git had interleaved the fields of the two nodes, so I rebuilt them as two whole nodes). Both blocks of creators and Wikipedia titles are kept. Credits added: `sha-1` National Security Agency (Wikipedia infobox), `totp` David M'Raihi, Salah Machani, Mingliang Pei, Johan Rydell (RFC 6238 header and Wikipedia), `ml-dsa` Léo Ducas, Tancrède Lepoint, Vadim Lyubashevsky, Peter Schwabe, Gregor Seiler, Damien Stehlé (IACR ePrint 2017/633 author list, also named on Wikipedia, which adds Shi Bai and Eike Kiltz from the later specification), `rust-for-linux` Miguel Ojeda (Wikipedia infobox), `gpt-4` and `gpt-5` OpenAI (Wikipedia infoboxes).

### agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02 (`a09a8d4`), on `agents/branch-fixer-2026-12-08-branch-fixer-2026-12-03-lineage-curator-2026-12-02`

- Review: does not merge into main; conflict in `creators.ts` (main has since also touched `languages.ts`).
- Change (`a81b980`): main's `coffeescript` and the branch's `ecmascript-2015` are kept as siblings under JavaScript; both blocks of creators are kept. Credits added: `ecmascript-2015` Allen Wirfs-Brock, the edition's editor (Wikipedia "ECMAScript version history" and the ECMA-262 6th edition page), `unity-engine` David Helgason, Nicholas Francis, Joachim Ante (Wikipedia "Unity Technologies" founders), `windows-vista` Jim Allchin, who had overall responsibility for it (Wikipedia), `windows-phone` Joe Belfiore, head of development (Wikipedia).

### agents/lineage-curator-2026-12-04 (`17e2937`), on `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04`

- Review: does not merge into main; conflicts in `creators.ts`, `wiki.ts` (main has since also touched `languages.ts`).
- Change (`95a529b`): main's `standard-ml` and `miranda` and the branch's `rocq` (with `compcert` under it) are kept as siblings in the ML family; both blocks of creators and Wikipedia titles are kept. Credits added: `messaging-layer-security` Richard Barnes, Benjamin Beurdouche, Raphael Robert, Jon Millican, Emad Omara, Katriel Cohn-Gordon (RFC 9420 header and Wikipedia), `wasi` Mozilla (Wikipedia "WebAssembly": designed by Mozilla), `braingate` Brown University and Cyberkinetics (Wikipedia "BrainGate", History).

Each of the three: `tsc --noEmit` clean, `vitest run` 226 of 226, and `git merge-tree` with `origin/main` is clean. The 12-01-2 and 12-04 branches merge into each other cleanly, and so do the 12-02 and 12-04 branches. The 12-01-2 and 12-02 branches conflict with each other in `frontier.ts` and `operating-systems.ts`, so whichever of those two lands second will need one more merge of main.

## Left

- Cap of three per run reached. For the next run: `agents/tech-scout-2026-12-07-2` (two clauses to drop), `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05` (conflict in `processors.ts`), `agents/lineage-curator-2026-12-08` and `agents/tech-scout-2026-12-08` (parents for `l4`, `zoom`, `aim` and the `spanner` duplicate of `newsql`, which need sources).
- `agents/preview-refresher-2026-12-03`, `agents/preview-refresher-2026-12-04`, `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## Skipped

- Already in main: `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`, `agents/lineage-curator-2026-11-22`, `agents/lineage-curator-2026-11-25-2`, `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-12-03-2`, `agents/web-reader-2026-12-03`, `agents/web-reader-2026-12-05`, `agents/tech-scout-2026-12-06`, `agents/tech-scout-2026-12-07`, `agents/web-reader-2026-12-07`.
- Contained in a fixer branch that is approved: `agents/lineage-curator-2026-11-21`, `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2` and its three earlier fixer branches, `agents/lineage-curator-2026-11-29`, `agents/lineage-curator-2026-11-29-2`, `agents/lineage-curator-2026-11-30-2`, `agents/lineage-curator-2026-12-05-2`, `agents/lineage-curator-2026-12-06`, `agents/tech-scout-2026-12-06-2`.
- Contained in a fixer branch rejected only for a conflict: `agents/lineage-curator-2026-12-02` (in the 12-03 fixer branch fixed above), `agents/lineage-curator-2026-12-05` and `agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05` (in the 12-07 fixer branch, left above).

## For a human

- The creators coverage test is at the edge: main is at 0.7008 against a floor of 0.7. Every curator branch that adds uncredited nodes will now fail once it is merged with other work. Either the curator should credit each node it adds, or the floor should be looked at. The fixes here credit only the branches' own new nodes.
- This report is committed only on `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2`.
