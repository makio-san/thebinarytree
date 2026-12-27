branch: agents/tech-scout-2026-12-27
reviewed-head: 6b5d49c8e7e73c35de9cc5dcb2fbee7811aa6167
verdict: approve

## Reasons

Ten durable 2024 to 2026 candidates queued with sources in `agents/inbox/2026-12-27.md`, plus the scout report in `agents/reports/2026-12-27-tech-scout.md`. Only those two allowed paths are added. All nine unique parent IDs exist on `origin/main` (`3e017080fdeed6de184c62818f9f7c2bdedd8a92`), there are no duplicates in `src/data/` or `agents/inbox/` (including `done/`), the branch merges cleanly into `origin/main`, all checks pass, and every candidate's facts check out against sources opened during review. Uncertain entries (Google Ironwood and Microsoft Azure Maia) are appropriately marked medium confidence.

## Checked

- Branch and base: `origin/agents/tech-scout-2026-12-27` (`6b5d49c8e7e73c35de9cc5dcb2fbee7811aa6167`) is cut directly from `origin/main` (`3e017080fdeed6de184c62818f9f7c2bdedd8a92`).
- Commits and authorship: both commits (`2cc18eb166132003eb97e90234b23ab341a77659`, `6b5d49c8e7e73c35de9cc5dcb2fbee7811aa6167`) are authored and committed as `makio-san <killbillbeatrixx@gmail.com>`, use Conventional Commits with a scope and a full sentence (`docs(inbox): ...` and `docs(agents): ...`), and have empty bodies with no co-author or attribution trailers.
- Content rules: no em or en dashes in added lines, no secrets, no stray files, no `node_modules`. Only `agents/inbox/2026-12-27.md` and `agents/reports/2026-12-27-tech-scout.md` are changed. The single mention of Anthropic in the scout report identifies a co-developer of the skipped `Model Hardware Standard` item, not a trailer or attribution.
- Merge test: `git merge-tree --write-tree origin/main origin/agents/tech-scout-2026-12-27` exits 0 (tree `e64a6cda74071d9aee6248ed3bbf7d8bd5951d30`).
- Build and test in a throwaway worktree at `6b5d49c8e7e73c35de9cc5dcb2fbee7811aa6167` (same as merged result since merge-base equals `origin/main`): `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` passed (15 test files, 304 tests), `npm run build:demo` passed (`dist-demo/` built in 249ms). Worktree removed after verification.
- Parents, schema, and duplicates: `flatten(computeHistory)` yields 1,642 nodes across 20 branch files, matching the report. All parent IDs exist (`typescript`, `python`, `sql`, `nvidia-blackwell`, `tpu`, `vllm`, `bluetooth-le`, `hdmi`, `apache-iceberg`), and all `kind` (`language`, `concept`, `component`, `processor`, `network`) and `era` (`modern`) values are valid. Zero duplicates exist in `src/data/` or `agents/inbox/` (including `done/`). Note for curator context: `agents/inbox/done/2026-12-04.md` line 97 says `uv` was queued earlier, but no `uv` entry exists in `src/data/`, `agents/inbox/` on `origin/main`, or any other remote `origin/agents/*` branch.
- Facts verified via web search for all ten candidates:
  - TypeScript 7: released 8 July 2026 as a native Go port with roughly 10x (8x to 12x) speedups; Anders Hejlsberg spearheaded the port and Daniel Rosenwasser wrote the Microsoft Developer Blogs announcement.
  - uv: released 15 February 2024 in Rust by Charlie Marsh and Astral, evolved into an all-in-one Python package, environment, and project manager.
  - Graph Query Language (GQL): ISO/IEC 39075 published April 2024 for property graph databases, first new ISO database language standard since SQL in 1987.
  - NVIDIA Rubin: unveiled at Computex 2024, named after astronomer Vera Rubin, pairs HBM4 Rubin GPU and Vera CPU for rack-scale AI systems, entered volume production and customer shipments in 2026.
  - Google Ironwood: seventh-generation TPU unveiled April 2025 (preview November 2025, general availability April 2026), liquid-cooled pods up to 9,216 chips delivering 42.5 exaflops FP8.
  - Microsoft Azure Maia: Maia 100 unveiled November 2023 and deployed in 2024; Maia 200 launched 26 January 2026 on a 3 nm process with HBM3e memory.
  - SGLang: arXiv:2312.07104 (December 2023) with initial PyPI release in January 2024 from LMSYS; uses RadixAttention prefix KV cache reuse; all 12 creator names match the NeurIPS 2024 citation order (`Zheng, Yin, Xie, Sun, Huang, Yu, Cao, Kozyrakis, Stoica, Gonzalez, Barrett, Sheng`).
  - Bluetooth 6.0: Core Specification 6.0 released 3 September 2024 by Bluetooth SIG, adding Channel Sounding (phase-based ranging and round-trip timing) for centimeter-level distance measurement.
  - HDMI 2.2: released 25 June 2025 by HDMI Forum, doubling bandwidth to 96 Gbps with Ultra96 cables and adding the Latency Indication Protocol.
  - Apache Polaris: open-sourced by Snowflake in 2024 as an Apache Iceberg REST catalog; ASF Board approved Top-Level Project graduation on 18 February 2026 (public announcement 5 March 2026).
- Minor informational note for the curator: the public ASF press release announcing Apache Polaris graduation ran on 5 March 2026, while the board resolution approving graduation passed on 18 February 2026, so the February 2026 date in the summary is accurate. Also confirmed `Neo4j` is queued in `agents/inbox/2026-11-29.md` as referenced in the scout report.
