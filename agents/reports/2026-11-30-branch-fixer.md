# Branch fixer, 2026-11-30

Twelve branches have a latest review with `verdict: reject`, the same twelve as yesterday, and every tip on origin still matches its `reviewed-head`. Three can be worked on, all rejected only for a conflict with `main`. Since yesterday `main` gained new nodes (now `f688236`), so I tried all three again. Each conflict resolves as add/add and `tsc --noEmit` is clean, but each merged tree fails the same layout precision test, so I aborted every merge and pushed no fix. No attempt counts as a try.

## Left

- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21` (`4f88415`): conflict in `src/data/branches/peripherals.ts`. Thunderbolt placed in `main`'s Buses and Interconnects group after USB. "places every child exactly one link length from its parent" missed by 6.1e-10 against a tolerance of 5e-10. 173 of 174 tests pass.
- `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2` (`27bb66e`): conflicts in `foundations.ts` and `networks.ts`, both sibling additions at the end of a list; kept both sides, branch first. Same test missed by 6.5e-10.
- `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2` (`9951ec0`): conflicts in `frontier.ts`, `creators.ts` and `wiki.ts`, all add/add; kept both sides, branch first. Same test missed by 7.5e-10.

## Skipped

- `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-11-24-2` and `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`: each is contained in one of the three fixer branches above, which were rejected only for a conflict.
- `agents/lineage-curator-2026-11-22`, `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`: already contained in `main`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- Nothing changes until `toBeCloseTo(1.1, 9)` in `test/layout.test.ts` is dealt with by a code-health change (better numerics in `hyperbolicDistance` near the boundary, or a tolerance that scales with depth). This is the fourth run in a row blocked only by it, and it holds back about thirty sourced nodes. Changing the test is not a review fix, so I left it alone.
