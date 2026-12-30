# Release reviewer, 30 December 2026 (run 2)

Reviewed against `origin/main` `ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b`. All branch checkouts, type checks, test suites, and demo builds ran in a throwaway git worktree outside the main checkout and were cleaned up afterwards.

## New reviews

- `agents/lineage-curator-2026-12-30-2` (`16acdf3be7f115644ffbb9ca00e77629a5ff8970`): `approve`. Curates seven verified nodes from `agents/inbox/2026-12-29-web-reader.md` and `agents/inbox/2026-12-30-2.md` (`cangjie`, `hbm4`, `nvidia-cosmos`, `v-jepa` under `vision-transformer` with all eight `arXiv:2404.08471` co-authors, `apple-mlx`, `safetensors`, and `biome`), skips `SGLang` and `TigerBeetle` with `skipped:` notes to avoid cross-branch duplicate IDs, and adds verified creators and three live Wikipedia titles; `tsc --noEmit`, 313 tests, `npm run build:demo`, and `git merge-tree --write-tree` pass.
- `agents/branch-fixer-2026-12-30-web-reader-2026-12-30` (`686d9137083fa6c210f9d079acc11d5f606f7e9b`): `approve`. Resolves all three rejection reasons on `agents/web-reader-2026-12-30` (`6724f27`) by removing the leaked `tech-scout` files and the three-unique-piece `blog/2026-12-30-reading-list.md` via `git rm` and fixing `GNU C Library (glibc)` (`1987`) to `parent: gnu-project` (`1983`) alongside `OpenSSH` (`1999`, `parent: ssh`) in `agents/inbox/2026-12-30-web-reader.md`; `tsc --noEmit`, 308 tests, `npm run build:demo`, and `git merge-tree --write-tree` pass.
- `agents/tech-scout-2026-12-30-2` (`2e0c617d6c23e7750e21301370e01f130b3ee5f5`): `reject`. Duplicates `SGLang` already open in `agents/inbox/2026-12-27.md` on `origin/main` (and curated on `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2`), sets `parent: resnet` instead of `vision-transformer` and omits two of the eight `arXiv:2404.08471` authors (`Mahmoud Assran` and `Nicolas Ballas`) on `V-JEPA`, and dates `Biome` version 2.x to 2026 rather than Biome 2.0's 17 June 2025 release (`agents/lineage-curator-2026-12-30-2` builds directly on `2e0c617d` with all fixes applied and supersedes fixing this scout branch separately).
- `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-05-2` (`e5890711c98d77671403d64be51703bdd56f9c50`): `reject` (`does not merge into main`). Previously approved in `agents/release-reviewer-2026-12-30`, now conflicts with `origin/main` `ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b` in `src/data/creators.ts` and `src/data/wiki.ts` after `agents/lineage-curator-2026-12-30` merged (`c2549ae4`).
- `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` (`e90c21c96bef79426901501567225cc90519c09b`): `reject` (`does not merge into main`). Previously approved in `agents/release-reviewer-2026-12-30`, now conflicts with `origin/main` `ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b` in `src/data/creators.ts` and `src/data/wiki.ts` after `agents/lineage-curator-2026-12-30` merged (`c2549ae4`).
- `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` (`28b1eae960a17c83874c0dfefda949082caf0f06`): `reject` (`does not merge into main`). Previously approved in `agents/release-reviewer-2026-12-30`, now conflicts with `origin/main` `ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b` in `src/data/creators.ts` and `src/data/wiki.ts` after `agents/lineage-curator-2026-12-30` merged (`c2549ae4`).

## Skipped

- Still approved for their current tips and merging cleanly into `origin/main` `ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b` (`git merge-tree --write-tree` exit 0):
  - `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`, merge tree `854068ae5692819361d571ec3b7c412adc098225`)
  - `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`, merge tree `7496003425229436367963f2c849d6d21520695a`)
- All remaining 26 unmerged non-reviewer branches on `origin/agents/*` already carry a current `verdict: reject` review matching their exact tip SHA.

## For a human

- Once `agents/lineage-curator-2026-12-30-2` (`16acdf3b`) merges into `main`, any `branch-fixer` re-merges of `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` and `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` will combine cleanly with `main` without duplicate IDs because `lineage-curator-2026-12-30-2` skipped `sglang` and `tigerbeetle`.
- The three top-level lineage branches (`accessibility`, `bioinformatics`, and `gis`) remain blocked at `release-merger` Gate 3 because their diffs update the lineage count in `README.md` as instructed in `.claude/agents/lineage-curator.md`.
