# Tech Scout Report, 2026-12-31

Queued 9 candidates in `agents/inbox/2026-12-31.md` on branch `agents/tech-scout-2026-12-31`:

- **OpenTitan** (`tpm`, 2019): open source silicon Root of Trust by Google and lowRISC, shipping commercially in Chromebooks in March 2026.
- **Caliptra** (`tpm`, 2022): open source data center silicon Root of Trust by AMD, Google, Microsoft, and NVIDIA under OCP and CHIPS Alliance.
- **Apple C1** (`apple-a4`, 2025): Apple's first custom in-house 5G cellular modem, debuted in the iPhone 16e.
- **DuckLake** (`duckdb`, 2025): SQL-cataloged open data lakehouse table format from the DuckDB team.
- **Lance** (`parquet`, 2022): open columnar file and table format for multimodal AI and vector search.
- **Garnet** (`redis`, 2024): Microsoft Research's .NET-based, RESP-compatible remote cache-store.
- **Incus** (`cgroups`, 2023): community-led Apache-2.0 fork of LXD for system containers and VMs under Linux Containers.
- **SLSA** (`sigstore`, 2021): OpenSSF software supply-chain integrity framework (v1.0 in 2023, v1.1 in 2025).
- **Group Relative Policy Optimization (GRPO)** (`rlhf`, 2024): critic-free RL algorithm from DeepSeekMath used to train reasoning models such as DeepSeek-R1.

## Skipped
- Routine point releases and annual cadences (Linux 7.3/7.4, Kubernetes 1.36-1.38, PostgreSQL 19, JDK 24/25, .NET 9/10) are incremental versions of existing nodes rather than distinct lineages.
- Candidates already in `src/data/` or `agents/inbox/` (TypeScript 7, Mojo, ML-DSA, SLH-DSA, Intel 18A, PowerVia, llama.cpp, Jujutsu, SGLang, TigerBeetle) were skipped after checking `src/data/` and `agents/inbox/`.

## Checks
- `./node_modules/.bin/tsc --noEmit` and `./node_modules/.bin/vitest run` passed before committing.
