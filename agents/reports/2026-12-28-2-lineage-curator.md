# Lineage curator, 2026-12-28 (second run)

Branch `agents/lineage-curator-2026-12-28-2`, cut from `origin/main` (`220fb92`) in an isolated worktree because another curator run and tech scout runs were active concurrently in the main checkout and had already claimed `agents/lineage-curator-2026-12-28`. Ten nodes added, none skipped.

## Which inbox files

Older open inbox files on `main` are either already handled on active unmerged fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03/04/05-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`), contain only entries already marked `skipped:`, or (`2026-12-18-2.md`) belong to the concurrent first run today. I left those untouched to avoid duplicate ids and processed `agents/inbox/2026-12-27.md` in full, moving it to `agents/inbox/done/2026-12-27.md`.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `typescript-7` | 2026 | `typescript` | languages.ts | Microsoft TypeScript 7.0 announcement (8 July 2026, native Go port, 8x to 12x speedups); Wikipedia, TypeScript |
| `uv` | 2024 | `python` | languages.ts | Astral blog ("uv: Python packaging in Rust", 15 February 2024, Charlie Marsh); GitHub `astral-sh/uv` |
| `gql` | 2024 | `sql` | languages.ts | Wikipedia, Graph Query Language (ISO/IEC 39075, April 2024, ISO/IEC JTC 1/SC 32/WG 3) |
| `nvidia-rubin` | 2026 | `nvidia-blackwell` | frontier.ts | Wikipedia, Rubin (microarchitecture) (HBM4, 2H 2026 launch); NVIDIA Vera Rubin coverage (Computex 2024, Vera CPU, 2026 shipments) |
| `google-ironwood` | 2025 | `tpu` | frontier.ts | Google Cloud Next 2025 Ironwood announcement (April 2025, 7th generation TPU, 9,216 chips, 42.5 exaflops FP8); Wikipedia, Tensor Processing Unit |
| `azure-maia` | 2024 | `tpu` | frontier.ts | Microsoft Azure Maia 100 (unveiled November 2023, deployed 2024) and Maia 200 (January 2026, 3 nm, HBM3e) announcements |
| `sglang` | 2024 | `vllm` | frontier.ts | arXiv `2312.07104` (SGLang and RadixAttention, LMSYS, 12 authors); GitHub `sgl-project/sglang` (January 2024) |
| `bluetooth-6` | 2024 | `bluetooth-le` | telecom.ts | Bluetooth SIG Core Specification 6.0 (September 2024, Channel Sounding PBR + RTT); Wikipedia, Bluetooth |
| `hdmi-2-2` | 2025 | `hdmi` | peripherals.ts | HDMI Forum 2.2 release (25 June 2025, 96 Gbps, Ultra96 cables, Latency Indication Protocol); Wikipedia, HDMI |
| `apache-polaris` | 2024 | `apache-iceberg` | data-stores.ts | Apache Polaris Top Level Project graduation (18 February 2026, Iceberg REST catalog, Snowflake 2024); GitHub `apache/polaris` |

All six Wikipedia titles (`TypeScript`, `Graph Query Language`, `Rubin (microarchitecture)`, `Tensor Processing Unit`, `Bluetooth`, `HDMI`) resolve cleanly in one batched API request with no redirects or missing pages. The remaining four (`uv`, `azure-maia`, `sglang`, `apache-polaris`) have no English Wikipedia article and were left without a title.

## Adjustments from the inbox

- `typescript-7`: credited `Anders Hejlsberg` alone rather than adding product manager Daniel Rosenwasser, matching the convention in `src/data/creators.ts`. Updated the `creditsOf('Anders Hejlsberg')` expectation in `test/creators.test.ts` accordingly.
- `uv`: tightened the summary to reflect that it launched in February 2024 as a replacement for pip and pip-tools before expanding to virtual environments, Python versions and project workflows later in 2024.
- `sglang`: confirmed all twelve authors in exact paper order from arXiv `2312.07104` and noted both the December 2023 paper and January 2024 GitHub release.

## For a human to look at

- `agents/lineage-curator-2026-12-28` in the shared checkout had two `tech-scout` commits (`48c1acd`, `09bdf3a`) land on it due to concurrent scheduled runs sharing one working tree; this run stayed completely isolated in its own worktree and branch `agents/lineage-curator-2026-12-28-2`.
- `agents/inbox/2026-12-18-2.md` remains open if the first curator run did not process it.

Type check, full test suite (308 tests) and demo build pass.
