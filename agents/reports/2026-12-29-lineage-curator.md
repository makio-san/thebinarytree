# Lineage curator, 2026-12-29

Branch `agents/lineage-curator-2026-12-29`, cut from `main` (`d0540d2`). Eight nodes added, none skipped.

## Which inbox files

Older open inbox files on `main` are already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, and `2026-12-27.md` on `agents/lineage-curator-2026-12-28-2`) or contain only entries marked `skipped:`. I left those untouched to avoid duplicate ids and processed the oldest untouched inbox file on `main`: `agents/inbox/2026-12-28.md` (8 entries). It is now in `agents/inbox/done/2026-12-28.md`. Newer scout branches (`agents/tech-scout-2026-12-28-2` and `agents/tech-scout-2026-12-29-2`) remain unmerged for later runs. Before writing, I checked all eight ids against `src/data/` and against the diffs of all unmerged agent branches; none was taken.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `hqc` | 2025 | `post-quantum` | security.ts | NIST announcement (11 March 2025 selection of HQC as code-based KEM backup to ML-KEM); `pqc-hqc.org` and Open Quantum Safe author list |
| `ualink` | 2025 | `nvlink` | frontier.ts | UALink Consortium (UALink 200G 1.0 specification released 8 April 2025); Wikipedia, `UALink` (up to 1,024 accelerators per pod) |
| `cpp26` | 2026 | `cpp` | languages.ts | Wikipedia, `C++26` (WG21 technical completion March 2026, DIS ballot October 2026, second technical finalization 21 November 2026; `std::meta`, contracts, `std::execution`) |
| `cosmic` | 2025 | `wayland` | operating-systems.ts | System76 announcement (COSMIC Epoch 1 and Pop!_OS 24.04 LTS released 11 December 2025); Wikipedia, `COSMIC desktop` (Rust, Iced toolkit, Wayland compositor) |
| `apple-m5` | 2025 | `apple-m1` | processors.ts | Apple Newsroom (15 October 2025 M5 announcement, third-generation 3-nanometre process, Neural Accelerator in each GPU core); Wikipedia, `Apple M5` |
| `thunderbolt-5` | 2024 | `thunderbolt` | peripherals.ts | Intel Thunderbolt 5 documentation (announced September 2023, shipping 2024, PAM-3, 80 Gbps bidirectional, 120 Gbps Bandwidth Boost, 240 W); Wikipedia, `Thunderbolt (interface)` |
| `ghostty` | 2024 | `tmux` | operating-systems.ts | `ghostty.org` and Mitchell Hashimoto release notes (Ghostty 1.0 released 26 December 2024, Zig, `libghostty`, Swift on macOS, GTK4 on Linux) |
| `amd-instinct-mi350` | 2025 | `amd-instinct-mi300a` | processors.ts | AMD launch announcement (12 June 2025, CDNA 4, 288 GB HBM3E, 8 TB/s); Wikipedia, `AMD Instinct` (TSMC 3 nm, native FP4 and FP6) |

All six Wikipedia titles (`UALink`, `C++26`, `COSMIC desktop`, `Apple M5`, `Thunderbolt (interface)`, `AMD Instinct`) resolve cleanly in one batched MediaWiki API request (`redirects=1`, no 429). `Ghostty` and `Hamming Quasi-Cyclic` have no English Wikipedia article (and `HQC` is a disambiguation page), so `ghostty` and `hqc` are left without a title.

## Changes from the inbox

- `hqc`: added the exact NIST selection date (11 March 2025) and used the accented spellings `Loïc Bidoux` and `Gilles Zémor` in `src/data/creators.ts` to match the NIST and `pqc-hqc.org` author lists.
- `cpp26`: updated the summary to reflect that after WG21's March 2026 technical completion, the October 2026 ISO DIS ballot failed and a second technical finalization followed on 21 November 2026; credited `ISO/IEC JTC 1/SC 22/WG 21` in `src/data/creators.ts` to match sibling `cpp20`.
- `apple-m5`: wrote "third-generation 3-nanometre process" rather than "N3P" to match the opened Apple Newsroom and Wikipedia sources verbatim.
- `ualink`: added AWS to the named promoter list and noted the 1,024-accelerator pod limit from the specification and Wikipedia article.

## For a human to look at

- `thunderbolt-5` shares `Thunderbolt (interface)` with `thunderbolt`, and `amd-instinct-mi350` shares `AMD Instinct` with `amd-instinct-mi300a`, because neither has its own standalone Wikipedia article yet.
- `ghostty` sits under `tmux` as suggested by the inbox (as the tree's terminal lineage under `gnu-screen` -> `tmux`).

Type check (`tsc --noEmit`) and the full test suite (15 files, 308 tests) pass.
