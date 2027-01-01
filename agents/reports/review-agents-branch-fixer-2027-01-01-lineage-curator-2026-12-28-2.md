branch: agents/branch-fixer-2027-01-01-lineage-curator-2026-12-28-2
reviewed-head: 5fa4084ddf5c7f4249b3ebc2b591d081dd1f3d72
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`) flagged in the 31 December (run 2) rejection of `agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2` (`2c235d51af6595cc3b9ceafb47cc771750134092`) by merging `origin/main` (`3c73488da8a48f078522ea0bcad33c2543285be3`) and keeping both sides' additions across all ten curated `2026-12-27.md` nodes (`typescript-7`, `uv`, `gql`, `nvidia-rubin`, `google-ironwood`, `azure-maia`, `sglang`, `bluetooth-6`, `hdmi-2-2`, and `apache-polaris`) with zero duplicate keys or dropped entries.

## Checked

- All five commits ahead of `origin/main` (`752df07aec592c80b0fa7e5523c5ac5cc8c8252c`, `7386825bf425a19a337bcac7d583a1152331fe18`, `e90c21c96bef79426901501567225cc90519c09b`, `2c235d51af6595cc3b9ceafb47cc771750134092`, and `5fa4084ddf5c7f4249b3ebc2b591d081dd1f3d72`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`3c73488da8a48f078522ea0bcad33c2543285be3`): only `src/data/**`, `test/creators.test.ts`, `agents/inbox/done/2026-12-27.md` (renamed from `agents/inbox/2026-12-27.md`), and `agents/reports/2026-12-28-2-lineage-curator.md`, with zero duplicate keys in `CREATORS` or `WIKI_TITLES`.
- Batched English Wikipedia API check (`redirects=1`, HTTP 200): all six added titles (`TypeScript`, page 8157205; `Graph Query Language`, page 61985190; `Rubin (microarchitecture)`, page 77110198; `Tensor Processing Unit`, page 50673241; `Bluetooth`, page 3742; and `HDMI`, page 537442) resolve directly to live main-namespace articles with zero missing or disambiguation pages.
- Spot-checked facts against primary sources and Wikipedia opened today:
  - `sglang` (`SGLang`, 2024, under `vllm` 2023, all twelve `arXiv:2312.07104` authors from `Lianmin Zheng` through `Ying Sheng`): verified directly against `https://arxiv.org/abs/2312.07104` (submitted 12 December 2023, RadixAttention KV cache reuse, GitHub `sgl-project/sglang` released January 2024).
  - `gql` (`Graph Query Language (GQL)`, 2024, under `sql`): verified against `Graph Query Language` Wikipedia extract (page 61985190, ISO/IEC 39075 released April 2024).
  - `nvidia-rubin` (2026, under `nvidia-blackwell`, Wikipedia page 77110198), `typescript-7` (2026, under `typescript`, creator `Anders Hejlsberg`, Wikipedia page 8157205), `hdmi-2-2` (2025, under `hdmi`, Wikipedia page 537442), and `bluetooth-6` (2024, under `bluetooth-le`, Wikipedia page 3742): all verified.
- Throwaway worktree verification at `5fa4084`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (318 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2027-01-01-lineage-curator-2026-12-28-2` exits 0 (`43743c6a244c753b450415de5cad00f9984b7155`).
