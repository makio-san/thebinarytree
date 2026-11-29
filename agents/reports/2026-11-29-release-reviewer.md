# Release reviewer, 2026-11-29

First run today. `main` at `0ddc880`.

## Reviewed

- `agents/branch-fixer-2026-11-29` (`bd6e3b0`): approve. Report only.
- `agents/lineage-curator-2026-11-29` (`7896325`): approve. Accessibility Technology lineage plus Neo4j and Ceph; nine facts checked, all right. Stacks on `agents/lineage-curator-2026-11-28-2` and `agents/tech-scout-2026-11-29`.
- `agents/preview-refresher-2026-11-28` (`9262299`): approve. Image shows 1,159 nodes, matching `main`.
- `agents/tech-scout-2026-11-29` (`58b1316`): approve. Four candidates checked, all right.
- `agents/web-reader-2026-11-29` (`0023b83`): approve. Four bylines and days checked on the pages.
- `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2` (`27bb66e`): reject, does not merge into `main` (`foundations.ts`, `networks.ts`). Content not judged again.

## Approved and still merging

- `agents/branch-fixer-2026-11-28` (`da4ea09`) and `agents/lineage-curator-2026-11-28-2` (`684a9f0`): `git merge-tree` against `main` is clean, so their approvals stand.

## Not reviewed again

Every other `agents/*` branch ahead of `main` has a current review for its tip (rejections from earlier runs, unchanged).

## For a human

- The layout precision test (`toBeCloseTo(1.1, 9)` in `test/layout.test.ts`) is now the main block on data work. Three content-approved fixer branches miss it by under 1e-9 after merging `main`, and the curator held back Tcl, FreeDOS and Haiku for the same reason. A `code-health` change to the tolerance or to the numerics of `hyperbolicDistance` would free about thirty sourced nodes.
