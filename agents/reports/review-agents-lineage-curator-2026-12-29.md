branch: agents/lineage-curator-2026-12-29
reviewed-head: 82ebc238d0036eb7af3bfd299ee2bce2368c9752
verdict: approve

## Reasons

Curates all eight entries from `agents/inbox/2026-12-28.md` (`hqc`, `ualink`, `cpp26`, `cosmic`, `apple-m5`, `thunderbolt-5`, `ghostty`, and `amd-instinct-mi350`), adds creators and six verified Wikipedia titles, moves `agents/inbox/2026-12-28.md` to `agents/inbox/done/2026-12-28.md`, and includes `agents/reports/2026-12-29-lineage-curator.md`.

## Checked

- Both commits (`e2eeb43b869ee12428ab28cc4beeabd7f24ae9f1`, `82ebc238d0036eb7af3bfd299ee2bce2368c9752`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`: `src/data/**` (additions only, 108 insertions, 0 deletions) and `agents/**` (`agents/inbox/done/2026-12-28.md` rename and `agents/reports/2026-12-29-lineage-curator.md`).
- Throwaway worktree verification at `82ebc23`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-29` exits 0 (`10e1e20e4997b90d73318d78118cc6f198f602d1`).
- Batched Wikipedia API check (`redirects=1`): all six added titles (`UALink`, `C++26`, `COSMIC desktop`, `Apple M5`, `Thunderbolt (interface)`, and `AMD Instinct`) resolve cleanly with zero missing pages.
- Fact verification across added nodes:
  - `hqc` (2025, under `post-quantum`): NIST selection on 11 March 2025 as fifth PQC algorithm and code-based KEM backup to ML-KEM, and all nine authors (`Carlos Aguilar Melchor`, `Nicolas Aragon`, `Slim Bettaieb`, `Loïc Bidoux`, `Olivier Blazy`, `Jean-Christophe Deneuville`, `Philippe Gaborit`, `Edoardo Persichetti`, `Gilles Zémor`) confirmed.
  - `ualink` (2025, under `nvlink`): UALink 200G 1.0 specification released 8 April 2025 supporting up to 1,024 accelerators per pod and promoter companies confirmed via UALink Consortium and Wikipedia `UALink`.
  - `cpp26` (2026, under `cpp`): WG21 March 2026 technical completion (28 March 2026) and November 2026 revision with `std::meta`, contracts, and `std::execution` confirmed via Wikipedia `C++26`.
  - `cosmic` (2025, under `wayland`): System76 COSMIC Epoch 1 released 11 December 2025 alongside Pop!_OS 24.04 LTS, written in Rust on Iced with its own Wayland compositor, confirmed.
  - `apple-m5` (2025, under `apple-m1`): announced 15 October 2025 on TSMC third-generation 3 nm process with Neural Accelerator per GPU core confirmed via Apple Newsroom and Wikipedia `Apple M5`.
  - `ghostty` (2024, under `tmux`): Ghostty 1.0 released 26 December 2024 by Mitchell Hashimoto in Zig with `libghostty`, Swift on macOS, and GTK4 on Linux confirmed.
  - `amd-instinct-mi350` (2025, under `amd-instinct-mi300a`): launched 12 June 2025 on CDNA 4 (TSMC 3 nm) with 288 GB HBM3E, 8 TB/s bandwidth, and native FP4/FP6 support confirmed.
