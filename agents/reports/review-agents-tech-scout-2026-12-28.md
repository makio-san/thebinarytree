branch: agents/tech-scout-2026-12-28
reviewed-head: 09bdf3a6edc6870c80d5c03d3abaaddf75c8e1e6
verdict: approve

## Reasons

Well-sourced inbox queue of eight durable 2024 to 2026 standards, releases, and hardware platforms (`HQC (Hamming Quasi-Cyclic)`, `UALink`, `C++26`, `COSMIC`, `Apple M5`, `Thunderbolt 5`, `Ghostty`, and `AMD Instinct MI350`) in `agents/inbox/2026-12-28.md`, plus `agents/reports/2026-12-28-tech-scout.md`.

- All eight parent IDs (`post-quantum`, `nvlink`, `cpp`, `wayland`, `apple-m1`, `thunderbolt`, `tmux`, `amd-instinct-mi300a`) exist in `src/data/branches/` on `origin/main`, all `kind` and `era` IDs match the schema, and none of the eight candidates duplicates an existing node in `src/data/` or a pending/archived entry in `agents/inbox/`.
- All six listed Wikipedia titles (`UALink`, `C++26`, `COSMIC desktop`, `Apple M5`, `Thunderbolt (interface)`, `AMD Instinct`) resolved to live, non-disambiguation main-namespace articles in a single batched English Wikipedia API query.

## Checked

- Full diff and report read: adds only `agents/inbox/2026-12-28.md` and `agents/reports/2026-12-28-tech-scout.md`.
- Gates in a throwaway worktree at `09bdf3a`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 files (308 tests) passed, `npm run build:demo` passed.
- Clean merge with `origin/main` `220fb92cc77d50e4acf1ae006d805505c6ecffa2` (`git merge-tree --write-tree` exit 0).
- Rules: both commits (`48c1acd`, `09bdf3a`) authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no co-author or attribution trailers, no em or en dashes, no secrets, stray files, or `node_modules`.
- Facts verified against primary and secondary sources opened today across all eight entries:
  - `HQC`: NIST March 2025 fifth post-quantum KEM selection based on quasi-cyclic syndrome decoding, and all nine named authors verified directly against `https://pqc-hqc.org/` and `https://pqc-hqc.org/team.html`.
  - `UALink`: UALink 200G 1.0 specification released on 8 April 2025 (`ualinkconsortium.org`).
  - `C++26`: ISO C++ feature set completed in March 2026 with `std::meta` compile-time reflection, contracts, and `std::execution`.
  - `COSMIC`: System76's Rust and Iced Wayland desktop environment, COSMIC Epoch 1.0 released on 11 December 2025 alongside Pop!_OS 24.04 LTS.
  - `Apple M5`: unveiled on 15 October 2025 on TSMC N3P with dedicated Neural Accelerators inside every GPU core.
  - `Thunderbolt 5`: announced September 2023, shipping in 2024 at 80 Gbps bidirectional (120 Gbps Bandwidth Boost) and up to 240 W power delivery.
  - `Ghostty`: Mitchell Hashimoto's Zig GPU-accelerated terminal emulator with `libghostty`, Swift on macOS, and GTK4 on Linux; version 1.0 released on 26 December 2024.
  - `AMD Instinct MI350`: CDNA 4 data center GPU series launched on 12 June 2025 with 288 GB of HBM3E memory.
