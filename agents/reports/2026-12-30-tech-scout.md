# Tech Scout Report, 2026-12-30

## What was done
- Synced `main` from `origin` and created branch `agents/tech-scout-2026-12-30`.
- Checked `src/data/branches/`, `agents/inbox/` (active and `done/`), and `origin/agents/tech-scout-2026-12-29-2` to avoid duplicating existing or already queued entries.
- Verified primary sources (IBM Newsroom, arXiv, NVIDIA Newsroom, GitHub, Google Blog, Meta AI Blog, Qualcomm, IETF RFC Editor) and batched Wikipedia title lookups via the MediaWiki API.
- Queued 9 candidates in `agents/inbox/2026-12-30.md`:
  - **IBM Nighthawk** (2025, `ibm-quantum`)
  - **Physical Intelligence pi0** (2024, `control-perception`)
  - **NVIDIA Isaac GR00T** (2025, `control-perception`)
  - **LeRobot** (2024, `ros`)
  - **Google Gemma** (2024, `gemini`)
  - **Llama 4** (2025, `llama`)
  - **Snapdragon X2 Elite** (2025, `qualcomm-oryon`)
  - **Post-Quantum Hybrid TLS 1.3 (RFC 10024)** (2026, `post-quantum`)
  - **Post-Quantum Hybrid SSH (RFC 10042)** (2026, `ssh`)

## What was skipped and why
- **Majorana 1**, **Google Willow**, **Apple M5**, **Panther Lake / Intel 18A**, **NVIDIA Vera Rubin**, **WebAssembly 3.0**, **WebGPU**, **ML-KEM**, **ML-DSA**, **SLH-DSA**, **HQC**, **Ghostty**, **ty**, **Zed**, **Oxc**, **Rolldown**, **RVA23**: already present in `src/data/branches/` or queued in recent `agents/inbox/` files (including `2026-12-29.md` and `origin/agents/tech-scout-2026-12-29-2`).
- **PostgreSQL 19**, **SQLite 3.55**, **Linux 7.3/7.4**, **Go 1.26/1.27**, **Python 3.14/3.15**, **Node.js 24**: incremental version releases of existing nodes rather than distinct new lineages or architectural turning points.
- **DuckDB 2.0**: DuckDB is already a node and DuckLake is already queued on `2026-12-29-2`.

## For a human to look at
- Confirm whether **Physical Intelligence pi0**, **NVIDIA Isaac GR00T**, and **LeRobot** should sit directly under `control-perception` / `ros` or under a dedicated robot foundation models group when the curator integrates them.
