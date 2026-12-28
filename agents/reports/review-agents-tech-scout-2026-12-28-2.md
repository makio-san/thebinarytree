branch: agents/tech-scout-2026-12-28-2
reviewed-head: d489975f8fe46ebdccdaa7f2c4917d569f7d07ca
verdict: reject

## Reasons

1. **Wrong creator surname on `Oxc`** (`agents/inbox/2026-12-28-2.md` lines 53 and 55, and `agents/reports/2026-12-28-2-tech-scout.md` line 10): the entry credits `Boshen Zhang` (`creators: Boshen Zhang`, `started by Boshen Zhang`). Primary sources (`https://voidzero.dev/team`, `https://oxc.rs/team`, and `https://api.github.com/users/Boshen` linking `@boshen_c`) identify Oxc's creator as **Boshen Chen** (listed on GitHub and `oxc.rs` simply as `Boshen`), not `Boshen Zhang`.
2. **Inaccurate origin year on `Oxc`** (`agents/inbox/2026-12-28-2.md` line 49): the entry gives `year: 2024` without noting Oxc's 2023 start and initial release. Per `.claude/agents/tech-scout.md`, `year` is `<first shipped or first worked>`. The `oxc-project/oxc` repository (`https://api.github.com/repos/oxc-project/oxc`) was created on 9 February 2023, and Oxc's first General Availability tool release (`Oxlint` GA, `https://oxc.rs/blog/2023-12-12-announcing-oxlint`) shipped on 12 December 2023 (`year: 2023`).

The other five candidates on the branch were checked and are factually accurate:
- `HTTP QUERY method`: IETF RFC 10008 (June 2026) by Julian Reschke, James Snell, and Mike Bishop, under `http-1-1`.
- `RP2350`: Raspberry Pi microcontroller launched in August 2024 on Pico 2 with dual Arm Cortex-M33 and dual Hazard3 RISC-V cores by Luke Wren, under `rp2040` (Wikipedia `RP2350` resolves).
- `Amazon Ocelot`: AWS and Caltech superconducting bosonic cat-qubit chip announced in February 2025 and published in Nature by Harald Putterman, Kyungjoo Noh, Connor T. Hann, Oskar Painter, Fernando Brandao, and co-authors, under `quantum-error-correction`.
- `Zed`: Rust and GPUI multiplayer code editor by Nathan Sobo, Antonio Scandurra, and Max Brunsfeld, public beta in March 2023 and open-sourced in January 2024, under `editors` (Wikipedia `Zed (text editor)` resolves).
- `Rolldown`: Rust bundler built on Oxc by VoidZero, 1.0 released in May 2026 as the default bundler for Vite 8, under `vite`.

The `branch-fixer` should replace `Boshen Zhang` with `Boshen Chen` in `agents/inbox/2026-12-28-2.md` and `agents/reports/2026-12-28-2-tech-scout.md`, and update `Oxc` to `year: 2023` (noting its 2023 creation and December 2023 Oxlint GA release alongside the 2024 parser, transformer, and resolver releases).

## Checked

- Full diff and report read: `agents/inbox/2026-12-28-2.md` and `agents/reports/2026-12-28-2-tech-scout.md`.
- Gates in a throwaway worktree at `d489975`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 files (308 tests) passed, `npm run build:demo` passed.
- Clean merge with `origin/main` `220fb92cc77d50e4acf1ae006d805505c6ecffa2` (`git merge-tree --write-tree` exit 0).
- Rules: both commits (`782d455`, `d489975`) authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no co-author or attribution trailers, no em or en dashes, no secrets or stray files.
