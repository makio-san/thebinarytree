# Lineage curator, 2026-12-30 (second run)

Branch `agents/lineage-curator-2026-12-30-2`, cut from unmerged `origin/agents/tech-scout-2026-12-30-2` (`2e0c617`, cleanly two commits ahead of `main` at `ce3b859`). Seven nodes added, two skipped (already added on unmerged curator branches).

## Which inbox files

Older open inbox files on `main` are either already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, and `2026-12-27.md`) or contain only `skipped:` entries. I processed the untouched web-reader inbox on `main`, `agents/inbox/2026-12-29-web-reader.md` (1 entry), and the newest unmerged tech-scout inbox, `agents/inbox/2026-12-30-2.md` (8 entries). Processed entries were archived to `agents/inbox/done/2026-12-29-web-reader.md` and `agents/inbox/done/2026-12-30-2.md`; skipped entries remain in `agents/inbox/2026-12-30-2.md` with `skipped:` notes. Before writing, all seven ids were checked against `src/data/` and against the diffs of all unmerged agent branches.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `cangjie` | 1976 | `ascii` | tools.ts | Wikipedia, `Cangjie input method` and `Chu Bong-Foo` (invented 1976, 24 basic radicals on QWERTY, patent released to public domain 1982) |
| `hbm4` | 2025 | `high-bandwidth-memory` | processors.ts | Wikipedia, `High Bandwidth Memory` (JEDEC HBM4 announced April 2025); EDN, Siemens and TrendForce coverage of JESD270-4 (2048-bit interface, 32 independent channels, 2 TB/s+ bandwidth) |
| `nvidia-cosmos` | 2025 | `diffusion-model` | frontier.ts | GitHub `NVIDIA/Cosmos` README and NVIDIA CES January 2025 announcement (open world foundation models, diffusion and autoregressive models, video tokenizers, physical AI for robotics and autonomous vehicles) |
| `v-jepa` | 2024 | `vision-transformer` | frontier.ts | arXiv `2404.08471` (submitted 15 February 2024, ViT-H/16 backbone, 8 authors) and GitHub `facebookresearch/jepa` README; arXiv V-JEPA 2 June 2025 coverage (over 1 million hours of video) |
| `apple-mlx` | 2023 | `pytorch` | frontier.ts | GitHub `ml-explore/mlx` README and release metadata (repo created November 2023, initial releases December 2023, BibTeX authors Awni Hannun, Jagrit Digani, Angelos Katharopoulos, Ronan Collobert) |
| `safetensors` | 2022 | `pytorch` | frontier.ts | GitHub `huggingface/safetensors` README, repo metadata (`2022-09-22`, release `python-v0.0.1` `2022-09-23`) and contributor profile (`Narsil`, Nicolas Patry at Hugging Face) |
| `biome` | 2023 | `eslint` | languages.ts | `biomejs.dev/blog/announcing-biome/` (29 August 2023, Emanuele Stoppa, official fork of Rome) and GitHub `biomejs/biome` metadata |

All three Wikipedia titles (`Cangjie input method`, `High Bandwidth Memory`, `Self-supervised learning`) resolved in one batched MediaWiki API request (`redirects=1`, no 429). `Biome (software)` and `Safetensors` do not exist on English Wikipedia, `MLX (software)` is an unrelated 1980s COMPUTE! magazine utility, and `NVIDIA Cosmos` has no standalone article, so `nvidia-cosmos`, `apple-mlx`, `safetensors` and `biome` are left without titles.

## Skipped

- `SGLang` (`agents/inbox/2026-12-30-2.md`): already added on unmerged branch `agents/lineage-curator-2026-12-28-2` (and fixed on `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2`) as `sglang`. Left in `agents/inbox/2026-12-30-2.md` with a `skipped:` note.
- `TigerBeetle` (`agents/inbox/2026-12-30-2.md`): already added on unmerged branch `agents/lineage-curator-2026-12-29-2` (and fixed on `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2`) as `tigerbeetle`. Left in `agents/inbox/2026-12-30-2.md` with a `skipped:` note.

## Changes from the inbox

- `v-jepa`: moved from `resnet` to `vision-transformer` in `src/data/branches/frontier.ts`, because arXiv `2404.08471` builds V-JEPA on a Vision Transformer backbone (`ViT-H/16`) rather than a convolutional ResNet. Added the two paper co-authors omitted from the inbox (`Mahmoud Assran` and `Nicolas Ballas`) to `src/data/creators.ts`.
- `nvidia-cosmos`: kept the summary to facts confirmed from `NVIDIA/Cosmos` and NVIDIA's CES 2025 announcement, omitting the unverified 4B-14B parameter range wording from the inbox.
- `hbm4`: `jedec.org` blocked automated requests behind Cloudflare, so specifications were verified via Wikipedia (`High Bandwidth Memory`) and industry coverage of JESD270-4 rather than bypassing the block.

## For a human to look at

- `hbm4` shares `High Bandwidth Memory` with `high-bandwidth-memory`, and `v-jepa` points to the broader `Self-supervised learning` article, because neither has a standalone Wikipedia article yet.
- `cangjie` sits under `ascii` as suggested by the web-reader inbox because the tree has no separate keyboard or text-input lineage yet.

Type check (`tsc --noEmit`) and the full test suite (15 files, 313 tests) pass.
