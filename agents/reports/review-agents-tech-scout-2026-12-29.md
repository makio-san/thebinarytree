branch: agents/tech-scout-2026-12-29
reviewed-head: da335612b832df796dce90ac58c4bce58c5653e7
verdict: approve

## Reasons

Queues nine well-sourced 2020 to 2025 technology candidates in `agents/inbox/2026-12-29.md` (`PCIe 7.0`, `Verifiable Credentials 2.0`, `Claude Code`, `Cursor`, `Zed`, `Playwright`, `Pkl`, `RP2350`, `Temporal`) plus its report `agents/reports/2026-12-29-tech-scout.md`. Every parent node ID exists on `origin/main`, all seven Wikipedia titles resolve, and all nine entries were re-verified against opened primary and secondary sources.

## Checked

- Both commits (`2ed467b0f596c3d3bf293d30500751dc766e6d56`, `da335612b832df796dce90ac58c4bce58c5653e7`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and carry no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` `d0540d28ca07a48c2fa007a497dd0695ff10e8e7`: `agents/inbox/2026-12-29.md` and `agents/reports/2026-12-29-tech-scout.md` only.
- Throwaway worktree verification at `da33561`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/tech-scout-2026-12-29` exits 0 (`9146b87d07adbd7fd00bd89fa8bcea43b64f2583`).
- Parent IDs, eras, and kinds checked against `src/data/` on `origin/main`: `pci-express` (2003), `webauthn` (2019), `claude` (2023), `vscode` (2015), `editors`, `chrome` (2008), `yaml` (2001), `rp2040` (2021), and `kubernetes` (2014) all exist and match the tree's chronology rules.
- Batched Wikipedia API check (`redirects=1`): `PCI Express`, `Verifiable credentials`, `Claude (AI)`, `Cursor (company)`, `Zed (text editor)`, `Playwright (software)`, and `RP2350` all resolve cleanly.
- Fact verification across all nine entries:
  - `PCIe 7.0`: PCI-SIG specification release on 11 June 2025, 128 GT/s, 512 GB/s bidirectional x16, PAM4 and FLIT encoding confirmed.
  - `Verifiable Credentials 2.0`: W3C Recommendation published 15 May 2025 confirmed directly at `https://www.w3.org/TR/vc-data-model-2.0/`.
  - `Claude Code`: February 2025 research preview and May 2025 general availability alongside Claude 4 confirmed.
  - `Cursor`: Anysphere VS Code fork launched in 2023 by Michael Truell, Sualeh Asif, Aman Sanger, and Arvid Lunnemark confirmed via Wikipedia `Cursor (company)`.
  - `Zed`: Rust and GPUI multiplayer editor by Nathan Sobo, Antonio Scandurra, and Max Brunsfeld, previewed in 2023 and open-sourced in January 2024, confirmed via Wikipedia `Zed (text editor)`.
  - `Playwright`: Microsoft cross-browser automation library launched 31 January 2020 confirmed via Wikipedia `Playwright (software)`.
  - `Pkl`: Apple's configuration language open-sourced at version 0.25 on 1 February 2024 confirmed directly on `https://pkl-lang.org/blog/introducing-pkl.html` ("by the Pkl Team on February 1st, 2024").
  - `RP2350`: Raspberry Pi August 2024 microcontroller on Pico 2 with dual Arm Cortex-M33 and dual Hazard3 RISC-V cores confirmed via Wikipedia `RP2350`.
  - `Temporal`: durable execution platform created by Maxim Fateev and Samar Abbas as successor to Uber's Cadence and launched in 2020 confirmed.
- Notes for the curator: `src/data/branches/languages.ts` already contains `temporal-js` (`name: 'Temporal'`, TC39 JavaScript Temporal), so give the workflow engine a distinct ID (such as `temporal-io` or `temporal-workflow`); also note that `Zed` and `RP2350` are queued on `agents/branch-fixer-2026-12-29-tech-scout-2026-12-28-2` as well, so deduplicate when curating both inboxes.
