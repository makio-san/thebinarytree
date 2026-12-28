# Tech scout report, 2026-12-28

Queued 8 candidates in `agents/inbox/2026-12-28.md`:

- **HQC (Hamming Quasi-Cyclic)** (2025, under `post-quantum`): NIST's fifth post-quantum cryptography standard, a code-based KEM backup to ML-KEM.
- **UALink** (2025, under `nvlink`): Open 200G scale-up accelerator interconnect specification (1.0 ratified April 2025).
- **C++26** (2026, under `cpp`): ISO C++ revision finalized technically in March 2026 with static reflection and contracts.
- **COSMIC** (2025, under `wayland`): System76's Rust-based, Wayland-native desktop environment (Epoch 1.0 released December 2025).
- **Apple M5** (2025, under `apple-m1`): Apple's N3P silicon with neural accelerators inside every GPU core.
- **Thunderbolt 5** (2024, under `thunderbolt`): 80/120 Gbps USB-C peripheral and display interconnect with 240 W power delivery.
- **Ghostty** (2024, under `tmux`): Mitchell Hashimoto's GPU-accelerated terminal emulator written in Zig (1.0 released December 2024).
- **AMD Instinct MI350** (2025, under `amd-instinct-mi300a`): CDNA 4 data center GPU with 288 GB HBM3E memory.

## Skipped

- **Rust 2024 Edition**, **Deno 2**, **Swift 6**, **PostgreSQL 19**, **Linux 7.0**: Pointed to or covered as ongoing versioned lines rather than separate tree nodes unless the curator wants edition/major-version milestones.
- **PCIe 7.0**, **CXL 4.0**, **USB4 v2**: Better folded into facts on `pci-express`, `cxl`, and `usb4` (as noted in earlier inbox notes for PCIe 7.0).
- **DeepSeek-R1**, **Free-threaded CPython**, **Intel 18A**, **RVA23 Profile**, **DuckDB**, **Valkey**, **Wi-Fi 7**, **WebGPU**, **WebAssembly 3.0**, **Agent2Agent**, **Ultra Ethernet**, **OpenXR**, **C23**, **Rocq**, **OpenTofu**, **Ladybird**, **AV2**: Already present in `src/data/branches/`.

## Notes for human review

- `git pull --ff-only origin main` timed out connecting to `github.com` at the start of the run, though `main` was already at `220fb92` (`Your branch is up to date with 'origin/main'`).
- All 8 candidates were checked against `src/data/branches/` and `agents/inbox/` (including `done/`).
