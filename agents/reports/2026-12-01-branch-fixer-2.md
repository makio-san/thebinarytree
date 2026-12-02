# Branch fixer, 2026-12-01, second run

Fifteen branches have a latest review with `verdict: reject`, and every tip on origin still matches its `reviewed-head`. Today's review added three, all rejected only for a conflict with `main`. `main` is now `25b56e0`. I tried three merges and each one resolves cleanly and passes the type check, but each merged tree fails the same layout precision test, so I aborted every merge and pushed no fix. No attempt counts as a try.

## Left

- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21` (`4f88415`): conflict in `src/data/branches/peripherals.ts`. Thunderbolt placed in `main`'s Buses and Interconnects group after USB. "places every child exactly one link length from its parent" missed by 5.78e-10 against a tolerance of 5e-10. 183 of 184 tests pass.
- `agents/lineage-curator-2026-11-29-2` (`af1b57c`): conflicts in `creators.ts` and `wiki.ts`, both add/add; kept both sides, branch first, no duplicate key. Same test missed by 5.50e-10. The branch alone passes 170 of 170.
- `agents/lineage-curator-2026-11-30-2` (`7f3748c`): conflicts in `frontier.ts` (GPT-2 and Mistral AI as siblings), `operating-systems.ts` (Tizen and Nix, then webOS, GNOME, KDE and Alpine Linux), `creators.ts` and `wiki.ts`, all add/add; kept both sides, branch first. Same test missed by 8.52e-10.

## Skipped

- `agents/lineage-curator-2026-11-29` (`7896325`): contained in `agents/lineage-curator-2026-11-29-2`, so it is handled with that branch.
- `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2` and `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`: contained in a fixer branch that has not been rejected or was rejected only for a conflict (this morning's `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2` and `-2026-11-25-2`, and the 21 November fixer above).
- `agents/lineage-curator-2026-11-22`, `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`: already contained in `main`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- `toBeCloseTo(1.1, 9)` in `test/layout.test.ts` now blocks three branches here, and probably this morning's two fixer branches as well once they are merged against today's `main`, since every added node pushes the deepest chain closer to the boundary. `main` alone passes 184 of 184. It needs a code-health change (better numerics in `hyperbolicDistance` near the boundary, or a tolerance that scales with depth). Changing the test is not a review fix, so I left it alone. This is the fifth run in a row blocked only by it.
