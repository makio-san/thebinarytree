branch: agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2
reviewed-head: 2c235d51af6595cc3b9ceafb47cc771750134092
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`) flagged in the 30 December (run 2) rejection of `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` (`e90c21c96bef79426901501567225cc90519c09b`) by merging `origin/main` (`d78ee26e64374c4104a07fedc194edc3d5a5bcee`) and keeping both sides' additions across all ten curated `2026-12-27.md` nodes (`typescript-7`, `uv`, `gql`, `nvidia-rubin`, `google-ironwood`, `azure-maia`, `sglang`, `bluetooth-6`, `hdmi-2-2`, and `apache-polaris`) with zero duplicate keys or dropped entries.

## Checked

- All four commits ahead of `origin/main` (`752df07aec592c80b0fa7e5523c5ac5cc8c8252c`, `7386825bf425a19a337bcac7d583a1152331fe18`, `e90c21c96bef79426901501567225cc90519c09b`, and `2c235d51af6595cc3b9ceafb47cc771750134092`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`d78ee26e64374c4104a07fedc194edc3d5a5bcee`): only `src/data/**`, `test/creators.test.ts`, `agents/inbox/done/2026-12-27.md` (renamed from `agents/inbox/2026-12-27.md`), and `agents/reports/2026-12-28-2-lineage-curator.md`, with zero duplicate keys in `creators.ts` or `wiki.ts`.
- Batched English Wikipedia API check (`redirects=1`): all six added titles (`TypeScript`, page 8157205; `Graph Query Language`, page 61985190; `Rubin (microarchitecture)`, page 77110198; `Tensor Processing Unit`, page 50673241; `Bluetooth`, page 3742; and `HDMI`, page 537442) resolve directly to live main-namespace articles with zero missing or disambiguation pages.
- Spot-checked facts against primary sources and Wikipedia opened today:
  - `sglang` (`SGLang`, 2024, under `vllm` 2023, all twelve `arXiv:2312.07104` authors from `Lianmin Zheng` through `Ying Sheng`): verified directly against `https://arxiv.org/abs/2312.07104` (submitted 12 December 2023, RadixAttention KV cache reuse, GitHub `sgl-project/sglang` released January 2024).
  - `gql` (`Graph Query Language (GQL)`, 2024, under `sql`): verified against `Graph Query Language` Wikipedia extract (page 61985190, ISO/IEC 39075 released April 2024).
  - `typescript-7` (2026, under `typescript`, creator `Anders Hejlsberg`), `hdmi-2-2` (2025, under `hdmi`), and `bluetooth-6` (2024, under `bluetooth-le`): all verified.
- Throwaway worktree verification at `2c235d5`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (313 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2` exits 0 (`15ca02e44c147cbf8b5f110f1a4b3276ecd0339b`).
