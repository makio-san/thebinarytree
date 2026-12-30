branch: agents/lineage-curator-2026-12-30
reviewed-head: 418b970b184c7e84bea12bb7b1d32481fd4fad6e
verdict: approve

## Reasons

Curates ten verified nodes from `agents/inbox/2026-12-28-2.md` and `agents/inbox/2026-12-29.md` (`http-query`, `playwright`, `rp2350`, `amazon-ocelot`, `claude-code`, `pcie-7`, `verifiable-credentials-2`, `zed`, `cursor`, and `pkl`), deduplicates `RP2350` and `Zed` across the two inboxes, leaves `Oxc`, `Rolldown`, and `Temporal` in place with `skipped:` notes to avoid cross-branch duplicate IDs and unconfirmed lineage, adds creators and seven verified Wikipedia titles, archives the processed entries under `agents/inbox/done/`, and documents the run in `agents/reports/2026-12-30-lineage-curator.md`.

## Checked

- All three commits (`7f507d33d7b07bddfe06aaa4843cd6c9afd82883`, `072de539fb4a20a93024e97bfd91e777b9cc3ce1`, and `418b970b184c7e84bea12bb7b1d32481fd4fad6e`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`afb96a60ff46478da2e26892063bf806d5551ac6`): only `src/data/**` (additions only, zero deletions and zero duplicate keys in `creators.ts` or `wiki.ts`) and `agents/**`.
- Batched English Wikipedia API check (`redirects=1`): all seven added titles (`RP2350`, `Zed (text editor)`, `PCI Express`, `Verifiable credentials`, `Claude (AI)`, `Cursor (company)`, and `Playwright (software)`) resolve directly to live main-namespace articles with zero missing or disambiguation pages.
- Primary-source and Wikipedia verification across all ten added nodes:
  - `http-query` (2026, under `http-1-1`): verified against `https://www.rfc-editor.org/rfc/rfc10008.txt` (IETF RFC 10008, Standards Track, June 2026, authors J. Reschke, J.M. Snell, and M. Bishop).
  - `verifiable-credentials-2` (2025, under `public-key`): verified against `https://www.w3.org/TR/vc-data-model-2.0/` (W3C Recommendation published 15 May 2025; specification Authors `Manu Sporny`, `Dave Longley`, `David Chadwick`, and `Ivan Herman`).
  - `pkl` (2024, under `yaml`): verified against `https://pkl-lang.org/blog/introducing-pkl.html` (open-sourced by Apple at version 0.25 on 1 February 2024).
  - `cursor` (2023, under `vscode`): verified against Wikipedia `Cursor (company)` (page 80693564; Anysphere founded by MIT co-founders Michael Truell, Sualeh Asif, Aman Sanger, and Arvid Lunnemark, SpaceX acquisition closed August 2026, app renamed Grok Build on 30 November 2026).
  - `zed` (2023, under `editors`): verified against Zed announcements and Wikipedia `Zed (text editor)` (page 75924445; Nathan Sobo, Antonio Scandurra, and Max Brunsfeld, public beta in March 2023, open-sourced 24 January 2024, Rust and GPUI).
  - `rp2350` (2024, under `rp2040`), `playwright` (2020, under `chrome`), `claude-code` (2025, under `claude`; research preview 24 February 2025, GA 22 May 2025), `amazon-ocelot` (2025, under `quantum-error-correction`; AWS and Caltech bosonic cat-qubit chip announced 27 February 2025 by Putterman, Noh, Hann, Painter, and Brandao), and `pcie-7` (2025, under `pci-express`; PCI-SIG release 11 June 2025, 128 GT/s, 512 GB/s bidirectional x16): all match opened sources.
- Throwaway worktree verification at `418b970`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/lineage-curator-2026-12-30` exits 0 (`fd985b55f645b8527da0e758e422c0cfa27b20d2`).
