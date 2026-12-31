# Lineage curator, 2026-12-30

Branch `agents/lineage-curator-2026-12-30`, cut from `main` (`afb96a6`). Ten nodes added, three skipped (two already added on an unmerged curator branch, one skipped for unconfirmed lineage), and two cross-file duplicates deduplicated.

## Which inbox files

Older open inbox files on `main` are either already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, and `2026-12-27.md`) or contain only `skipped:` entries. The unmerged `agents/tech-scout-2026-12-29-2` inbox (`2026-12-29-2.md`) is already handled on `agents/lineage-curator-2026-12-29-2`. I processed the two oldest untouched inbox files on `main`: `agents/inbox/2026-12-28-2.md` (6 entries) and `agents/inbox/2026-12-29.md` (9 entries). Processed entries were archived to `agents/inbox/done/2026-12-28-2.md` and `agents/inbox/done/2026-12-29.md`; skipped entries remain in `agents/inbox/` with `skipped:` notes. Before writing, all ten ids were checked against `src/data/` and against the diffs of all unmerged agent branches.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `http-query` | 2026 | `http-1-1` | networks.ts | RFC 10008 (`rfc-editor.org/rfc/rfc10008.txt`, June 2026, authors J. Reschke, J.M. Snell, M. Bishop) |
| `playwright` | 2020 | `chrome` | networks.ts | Wikipedia, `Playwright (software)` (Microsoft, launched 31 January 2020, Chromium, Firefox and WebKit) |
| `rp2350` | 2024 | `rp2040` | mobile.ts | Wikipedia, `RP2350` (August 2024, Raspberry Pi Pico 2, Arm Cortex-M33 and Hazard3 RISC-V cores); Raspberry Pi and RISC-V coverage of Luke Wren's Hazard3 |
| `amazon-ocelot` | 2025 | `quantum-error-correction` | frontier.ts | About Amazon announcement (27 February 2025, AWS and Caltech, cat qubits, up to 90% error correction overhead reduction); Nature Vol. 638 pp. 927-934 / arXiv author list |
| `claude-code` | 2025 | `claude` | frontier.ts | Anthropic announcements (`anthropic.com/news/claude-3-7-sonnet`, 24 February 2025 research preview; `anthropic.com/news/claude-4`, 22 May 2025 GA); Wikipedia, `Claude (AI)` |
| `pcie-7` | 2025 | `pci-express` | peripherals.ts | PCI-SIG BusinessWire release (11 June 2025, 128 GT/s, 512 GB/s bidirectional x16, PAM4, Flit); Wikipedia, `PCI Express` |
| `verifiable-credentials-2` | 2025 | `public-key` | security.ts | W3C Recommendation (`w3.org/TR/vc-data-model-2.0/`, 15 May 2025, selective disclosure, credential status, JOSE and COSE, authors Manu Sporny, Dave Longley, David Chadwick, Ivan Herman); Wikipedia, `Verifiable credentials` |
| `zed` | 2023 | `editors` | tools.ts | `zed.dev/blog/zed-is-now-open-source` (24 January 2024 open sourcing, GPUI) and `zed.dev/about` (Atom, Tree-sitter); March 2023 public beta coverage; Wikipedia, `Zed (text editor)` |
| `cursor` | 2023 | `vscode` | tools.ts | Wikipedia, `Cursor (company)` (Anysphere, SpaceX acquisition August 2026, renamed Grok Build 30 November 2026) and Anysphere founder coverage (Michael Truell, Sualeh Asif, Aman Sanger, Arvid Lunnemark) |
| `pkl` | 2024 | `yaml` | tools.ts | `pkl-lang.org/blog/introducing-pkl.html` (1 February 2024, Apple Inc., JSON/YAML/plist output) and GitHub `apple/pkl` release `0.25.0` (1 February 2024) |

All seven Wikipedia titles (`RP2350`, `Zed (text editor)`, `PCI Express`, `Verifiable credentials`, `Claude (AI)`, `Cursor (company)`, `Playwright (software)`) resolved in one batched MediaWiki API request (`redirects=1`, no 429). `http-query`, `amazon-ocelot`, and `pkl` have no English Wikipedia article and are left without a title.

## Skipped

- `Oxc` and `Rolldown` (`agents/inbox/2026-12-28-2.md`): already added on unmerged branch `agents/lineage-curator-2026-12-29-2` as `oxc` and `rolldown`. Left in `agents/inbox/2026-12-28-2.md` with `skipped:` notes to avoid duplicate ids and merge conflicts.
- `Temporal` (`agents/inbox/2026-12-29.md`): v1.0.0 release date (30 September 2020 on GitHub `temporalio/temporal`) and creators (Maxim Fateev, Samar Abbas) are confirmed, but the suggested parent `kubernetes` is not its lineage. Temporal forked from Uber Cadence (which grew out of Amazon SWF and Azure Durable Task Framework), and neither ancestor is in the tree yet. Kept in `agents/inbox/2026-12-29.md` with a `skipped:` note.

## Changes from the inbox

- `RP2350` and `Zed` appeared in both `2026-12-28-2.md` and `2026-12-29.md`; each was added once and both copies were archived to `done/`. For `zed`, used `2023` (first public beta, March 2023) rather than `2024` (open-source release, 24 January 2024) and noted both dates in the summary. For `rp2350`, mentioned Luke Wren's Hazard3 RISC-V cores in the summary and left `CREATORS` empty to match sibling `rp2040`, since RP2350 was built by the Raspberry Pi ASIC team rather than one person.
- `verifiable-credentials-2`: moved from `webauthn` to the `public-key` group in `security.ts` alongside `webauthn`, since Verifiable Credentials does not descend from WebAuthn. Added the four specification authors named in the W3C Recommendation (`Manu Sporny`, `Dave Longley`, `David Chadwick`, `Ivan Herman`) to `src/data/creators.ts`.
- `claude-code`: confirmed the exact research preview date (`24 February 2025`, alongside Claude 3.7 Sonnet) and GA date (`22 May 2025`, with Claude 4) from Anthropic's announcements.
- `cursor`: updated the summary to reflect Wikipedia's record that SpaceX acquired Anysphere in August 2026 and renamed the app Grok Build on 30 November 2026.

## For a human to look at

- `pcie-7` shares `PCI Express` with `pci-express`, and `claude-code` shares `Claude (AI)` with `claude`, because neither has its own standalone Wikipedia article yet.
- `playwright` sits under `chrome` as suggested by the inbox because neither `selenium` nor `puppeteer` is in the tree yet.

Type check (`tsc --noEmit`) and the full test suite (15 files, 308 tests) pass.
