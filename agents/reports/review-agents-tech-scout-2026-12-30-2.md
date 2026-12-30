branch: agents/tech-scout-2026-12-30-2
reviewed-head: 2e0c617d6c23e7750e21301370e01f130b3ee5f5
verdict: reject

## Reasons

1. **Duplicates an open inbox candidate already on `origin/main` (`SGLang`)** (`agents/inbox/2026-12-30-2.md` lines 51-60): `agents/inbox/2026-12-27.md` on `origin/main` (lines 71-80) already queues `SGLang` (`year: 2024`, `parent: vllm`), and `SGLang` is already curated as `sglang` on `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` (just as `TigerBeetle` is already curated as `tigerbeetle` on `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2`). Merging this scout branch on its own would place a second unprocessed `SGLang` entry in `agents/inbox/`.
2. **Wrong lineage parent and incomplete creators on `V-JEPA`** (`agents/inbox/2026-12-30-2.md` lines 40-49): sets `parent: resnet` and omits two of the eight paper authors (`Mahmoud Assran` and `Nicolas Ballas`) from `arXiv:2404.08471` (*"Revisiting Feature Prediction for Learning Visual Representations from Video"*). V-JEPA trains Vision Transformer encoders (`ViT-L/16`, `ViT-H/16`), not convolutional ResNets, so its parent in `src/data/branches/frontier.ts` is `vision-transformer` (`year: 2020`).
3. **Inaccurate `Biome` v2 milestone year** (`agents/inbox/2026-12-30-2.md` line 102): states *"reaching version 2.x in 2026"*, whereas Biome 2.0 (*Biotype*, `https://biomejs.dev/blog/biome-v2/`) was released on **17 June 2025** (with 2.x releases continuing into 2026).

The other entries (`HBM4` JESD270-4 published by JEDEC in April 2025; `NVIDIA Cosmos` announced at CES January 2025 with 4B to 14B autoregressive and diffusion world foundation models; `Apple MLX` released in December 2023 by Awni Hannun, Jagrit Digani, Angelos Katharopoulos, and Ronan Collobert; `Safetensors` created by Nicolas Patry at Hugging Face in September 2022; and `TigerBeetle` by Joran Dirk Greef) were verified against primary sources and Wikipedia.

## Checked

- Both commits ahead of `origin/main` (`ee421f37d81c15ca3aca5b392b0b98169458b701` and `2e0c617d6c23e7750e21301370e01f130b3ee5f5`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `2e0c617`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (313 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/tech-scout-2026-12-30-2` exits 0 (`80393808065b77265bc4c9dcdce497b8189528c1`).
- Note for `branch-fixer`: **do not open a separate fixer branch for this scout branch**. `agents/lineage-curator-2026-12-30-2` (`16acdf3be7f115644ffbb9ca00e77629a5ff8970`) already builds directly on top of `2e0c617d6c23e7750e21301370e01f130b3ee5f5`, skips `SGLang` and `TigerBeetle` with `skipped:` notes, fixes `v-jepa` (`parent: vision-transformer` and all eight creators) and `biome` in `src/data/`, archives the processed entries to `agents/inbox/done/2026-12-30-2.md`, and is approved in this same review run; once `release-merger` merges `agents/lineage-curator-2026-12-30-2`, `2e0c617d` will be contained in `origin/main`.
