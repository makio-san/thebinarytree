# Tech Scout Report, 2026-12-29

## Summary
Queued 9 durable candidates in `agents/inbox/2026-12-29.md` on branch `agents/tech-scout-2026-12-29`:
- Standards and hardware: PCIe 7.0 (2025), Verifiable Credentials 2.0 (2025), RP2350 (2024)
- Developer tools and languages: Claude Code (2025), Cursor (2023), Zed (2024), Playwright (2020), Pkl (2024), Temporal (2020)

## Skipped and why
- Routine language and runtime point/version releases (Rust 1.85-1.101, Python 3.14-3.15, Go 1.24-1.27, Java 25-27, Swift 6.1-6.4, PostgreSQL 18-19, Node.js 24/26, Deno 2.5-2.9, Bun 1.3-1.5, Linux 7.0) were skipped as incremental releases on nodes already in the tree.
- Items already present in `src/data/` or `agents/inbox/` (including `done/`): TypeScript 7, uv, GQL, NVIDIA Rubin, Google Ironwood, Microsoft Azure Maia, SGLang, Bluetooth 6.0, HDMI 2.2, HQC, UALink, C++26, COSMIC, Apple M5, Thunderbolt 5, Ghostty, AMD Instinct MI350, WebAssembly 3.0, DuckDB, Valkey, Google Willow, Majorana 1, DeepSeek-R1, Llama, Qwen, Model Context Protocol, Agent2Agent, WebGPU, Jujutsu, Polars, Mojo, Gleam.
- Draft or unshipped standards (PCIe 8.0, Wi-Fi 8) were skipped.

## Notes for human / curator
- `Temporal` (durable execution) is placed under `kubernetes` with `confidence: medium`; the curator may prefer another distributed-systems parent in `networks.ts` or `data-stores.ts`.
- `Claude Code` and `Cursor` have Wikipedia articles that redirect to `Claude (AI)` and `Cursor (company)`, respectively, as noted in their `wikipedia` fields.
