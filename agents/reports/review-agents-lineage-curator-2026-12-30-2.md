branch: agents/lineage-curator-2026-12-30-2
reviewed-head: 16acdf3be7f115644ffbb9ca00e77629a5ff8970
verdict: approve

## Reasons

Curates seven verified nodes from `agents/inbox/2026-12-29-web-reader.md` and `agents/inbox/2026-12-30-2.md` (`cangjie`, `hbm4`, `nvidia-cosmos`, `v-jepa`, `apple-mlx`, `safetensors`, and `biome`), skips `SGLang` and `TigerBeetle` with `skipped:` notes to avoid cross-branch duplicate IDs against pending fixer branches, and corrects every issue from the underlying `agents/tech-scout-2026-12-30-2` inbox (`v-jepa` placed under `vision-transformer` rather than `resnet` with all eight `arXiv:2404.08471` co-authors, and `biome` written without the inaccurate v2-in-2026 wording).

## Checked

- All five commits ahead of `origin/main` (`ee421f37d81c15ca3aca5b392b0b98169458b701`, `2e0c617d6c23e7750e21301370e01f130b3ee5f5`, `c393b3c43527e4cb761463354a5474d9550e91b2`, `0bc8af5bbffe307b182f243b30c932144b852799`, and `16acdf3be7f115644ffbb9ca00e77629a5ff8970`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b`): only `src/data/**` (additions only, zero deletions and zero duplicate keys in `creators.ts` or `wiki.ts`) and `agents/**`.
- Batched English Wikipedia API check (`redirects=1`): all three added titles (`Cangjie input method`, page 310734; `High Bandwidth Memory`, page 44636056; and `Self-supervised learning`, page 67902375) resolve directly to live main-namespace articles with zero missing or disambiguation pages.
- Spot-checked facts against Wikipedia extracts and primary sources opened today:
  - `cangjie` (`Cangjie Input Method`, 1976, `era: 'personal'`, under `ascii` 1963, creator `Chu Bong-Foo`): invented in 1976 for entering Chinese characters on a standard QWERTY keyboard via 24 basic graphical radicals, with patent rights released into the public domain in 1982 (`Cangjie input method` and `Chu Bong-Foo` Wikipedia extracts).
  - `hbm4` (`HBM4`, 2025, `era: 'modern'`, under `high-bandwidth-memory` 2013): JEDEC JESD270-4 standard published in April 2025, doubling stack interface width to 2048 bits and independent channels to 32 per stack for 2 TB/s+ bandwidth (`High Bandwidth Memory` Wikipedia extract and JEDEC JESD270-4 specification summaries).
  - `v-jepa` (`V-JEPA`, 2024, `era: 'modern'`, under `vision-transformer` 2020): Meta AI's Video Joint-Embedding Predictive Architecture introduced in February 2024 on Vision Transformer encoders (`ViT-L/16`, `ViT-H/16`) by all eight `arXiv:2404.08471` authors (`Adrien Bardes`, `Quentin Garrido`, `Jean Ponce`, `Xinlei Chen`, `Michael Rabbat`, `Yann LeCun`, `Mahmoud Assran`, and `Nicolas Ballas`), followed by V-JEPA 2 in June 2025 trained on over one million hours of video.
  - `apple-mlx` (`2023`, under `pytorch`, creators `Awni Hannun`, `Jagrit Digani`, `Angelos Katharopoulos`, `Ronan Collobert`), `safetensors` (`2022`, under `pytorch`, creator `Nicolas Patry` at Hugging Face in September 2022), `nvidia-cosmos` (`2025`, under `diffusion-model`, CES January 2025), and `biome` (`2023`, under `eslint`, announced 29 August 2023 by `Emanuele Stoppa` as the community fork of Rome): all verified.
- Throwaway worktree verification at `16acdf3`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (313 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-30-2` exits 0 (`5c9e2cc89535c6997de575fbd244422b63f42292`).
