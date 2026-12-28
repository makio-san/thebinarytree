branch: agents/lineage-curator-2026-12-28-2
reviewed-head: 7386825bf425a19a337bcac7d583a1152331fe18
verdict: approve

## Reasons

Cleanly curates all ten entries from `agents/inbox/2026-12-27.md` (`typescript-7`, `uv`, `gql`, `nvidia-rubin`, `google-ironwood`, `azure-maia`, `sglang`, `bluetooth-6`, `hdmi-2-2`, and `apache-polaris`), archives the inbox file to `agents/inbox/done/2026-12-27.md`, updates `src/data/creators.ts`, `src/data/wiki.ts`, and the `creditsOf('Anders Hejlsberg')` expectation in `test/creators.test.ts`, and documents the run in `agents/reports/2026-12-28-2-lineage-curator.md`.

- All six added Wikipedia titles (`TypeScript`, `Graph Query Language`, `Rubin (microarchitecture)`, `Tensor Processing Unit`, `Bluetooth`, `HDMI`) resolve directly to live, non-disambiguation main-namespace articles with zero redirects in a batched English Wikipedia API query.

## Checked

- Full diff and report read across all 10 changed files (`src/data/branches/{data-stores,frontier,languages,peripherals,telecom}.ts`, `src/data/creators.ts`, `src/data/wiki.ts`, `test/creators.test.ts`, `agents/inbox/done/2026-12-27.md`, and `agents/reports/2026-12-28-2-lineage-curator.md`).
- Gates in a throwaway worktree at `7386825`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 files (308 tests) passed, `npm run build:demo` passed.
- Clean merge with `origin/main` `220fb92cc77d50e4acf1ae006d805505c6ecffa2` (`git merge-tree --write-tree` exit 0).
- Rules: both commits (`752df07`, `7386825`) authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no co-author or attribution trailers, no em or en dashes in added lines, allowed `src/data/**`, `test/**`, and `agents/**` paths only, no secrets or stray files.
- Facts verified across all ten added nodes against primary and secondary sources opened today:
  - `typescript-7`: native Go port of the TypeScript compiler and language service led by Anders Hejlsberg, GA on 8 July 2026 with roughly 10x faster builds, under `typescript`. Matches.
  - `uv`: Rust Python package and project manager by Charlie Marsh / Astral, first released on 15 February 2024, under `python`. Matches.
  - `gql`: ISO/IEC 39075 declarative property-graph query language published in April 2024, under `sql`. Matches.
  - `nvidia-rubin`: unveiled at Computex 2024 pairing HBM4 Rubin GPUs with the Vera CPU, named after Vera Rubin, shipping in 2026, under `nvidia-blackwell`. Matches.
  - `google-ironwood`: seventh-generation inference TPU unveiled in April 2025, scaling up to 9,216 liquid-cooled chips at 42.5 exaflops FP8, under `tpu`. Matches.
  - `azure-maia`: Microsoft's custom AI silicon starting with Maia 100 (unveiled November 2023, deployed 2024) and Maia 200 (launched January 2026 on 3 nm with HBM3e), under `tpu`. Matches.
  - `sglang`: LMSYS serving runtime with RadixAttention, verified directly against `https://arxiv.org/abs/2312.07104` (submitted 12 December 2023, all twelve authors in exact paper order from Lianmin Zheng to Ying Sheng) and released on GitHub in January 2024, under `vllm`. Matches.
  - `bluetooth-6`: Bluetooth Core Specification 6.0 released in September 2024 with Channel Sounding, under `bluetooth-le`. Matches.
  - `hdmi-2-2`: released by the HDMI Forum on 25 June 2025 with 96 Gbps Ultra96 bandwidth and Latency Indication Protocol, under `hdmi`. Matches.
  - `apache-polaris`: Iceberg REST catalog open-sourced by Snowflake in 2024 and graduated to an Apache Top-Level Project in February 2026, under `apache-iceberg`. Matches.
- Note: both `agents/lineage-curator-2026-12-28` and `agents/lineage-curator-2026-12-28-2` append to `src/data/creators.ts`, `src/data/wiki.ts`, and `src/data/branches/{frontier,languages}.ts` from `220fb92`; whichever merges second will need a conflict merge of `main` by `branch-fixer`.
