branch: agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2
reviewed-head: e90c21c96bef79426901501567225cc90519c09b
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`) flagged in the 29 December rejection of `agents/lineage-curator-2026-12-28-2` (`7386825bf425a19a337bcac7d583a1152331fe18`) by merging `origin/main` (`afb96a60ff46478da2e26892063bf806d5551ac6`) and keeping both sides' additions across all ten curated `2026-12-27.md` nodes (`typescript-7`, `uv`, `gql`, `nvidia-rubin`, `google-ironwood`, `azure-maia`, `sglang`, `bluetooth-6`, `hdmi-2-2`, and `apache-polaris`) with zero duplicates or dropped entries.

## Checked

- All three commits ahead of `origin/main` (`752df07aec592c80b0fa7e5523c5ac5cc8c8252c`, `7386825bf425a19a337bcac7d583a1152331fe18`, and `e90c21c96bef79426901501567225cc90519c09b`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`afb96a60ff46478da2e26892063bf806d5551ac6`): only `src/data/**`, `test/creators.test.ts`, `agents/inbox/done/2026-12-27.md` (renamed from `agents/inbox/2026-12-27.md`), and `agents/reports/2026-12-28-2-lineage-curator.md`, with zero duplicate keys in `creators.ts` or `wiki.ts`.
- Batched English Wikipedia API check (`redirects=1`): all six added titles (`TypeScript`, `Graph Query Language`, `Rubin (microarchitecture)`, `Tensor Processing Unit`, `Bluetooth`, and `HDMI`) resolve directly to live main-namespace articles with zero missing or disambiguation pages.
- Spot-checked facts against primary sources and Wikipedia opened today:
  - `typescript-7` (2026, under `typescript`, creator `Anders Hejlsberg`): Microsoft's native Go port of the TypeScript compiler and language service released on 8 July 2026 with roughly tenfold faster full builds.
  - `gql` (2024, under `sql`): ISO/IEC 39075 property-graph query language published in April 2024 (`Graph Query Language`, page 61985190).
  - `hdmi-2-2` (2025, under `hdmi`): HDMI Forum specification 2.2 released 25 June 2025 with 96 Gbps Ultra96 bandwidth and Latency Indication Protocol.
  - `nvidia-rubin` (2026, under `nvidia-blackwell`, `Rubin (microarchitecture)`, page 77110198): HBM4 Rubin GPU and Vera CPU platform unveiled at Computex 2024 and shipping in 2026.
- Throwaway worktree verification at `e90c21c`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` exits 0 (`cf1cb5502df20020973f2c82cf2809e8417025a2`).
