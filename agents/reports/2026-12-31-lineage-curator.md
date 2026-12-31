# Lineage curator, 2026-12-31

Branch `agents/lineage-curator-2026-12-31`, cut from unmerged `origin/agents/tech-scout-2026-12-31` (`fc65f79`, cleanly two commits ahead of `main` at `d78ee26`). Nine nodes added, two skipped (already added on an unmerged curator branch).

## Which inbox files

Older open inbox files on `main` are either already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, and `2026-12-27.md`) or contain only `skipped:` entries. I processed the untouched web-reader inbox on `main`, `agents/inbox/2026-12-30-web-reader.md` (2 entries), and the newest unmerged tech-scout inbox, `agents/inbox/2026-12-31.md` (9 entries). Processed entries were archived to `agents/inbox/done/2026-12-30-web-reader.md` and `agents/inbox/done/2026-12-31.md`; skipped entries remain in `agents/inbox/2026-12-31.md` with `skipped:` notes. Before writing, all nine ids were checked against `src/data/` and against the diffs of all unmerged agent branches.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `glibc` | 1988 | `gnu-project` | open-source.ts | `gnu.org/software/libc/` ("started circa 1988", LGPL, ISO C and POSIX APIs), `sourceware.org/glibc/wiki/Glibc Timeline` (`1988-01-01` pre-release by Roland McGrath), Wikipedia `Glibc` |
| `openssh` | 1999 | `ssh` | security.ts | `openssh.com/history.html` (initial import 26 September 1999, OpenBSD 2.6, derived from Tatu Ylonen's SSH 1.2.12 via Bjorn Gronvall's OSSH, naming Theo de Raadt, Niels Provos, Markus Friedl, Bob Beck, Aaron Campbell and Dug Song), Wikipedia `OpenSSH` |
| `opentitan` | 2019 | `tpm` | security.ts | `opentitan.org/`, GitHub `lowRISC/opentitan` (`created_at` 26 August 2019, README), Wikipedia `LowRISC` (`OpenTitan` redirects to `LowRISC#OpenTitan`), March 2026 Google and Nuvoton announcements for Earl Grey silicon in commercial Chromebooks |
| `caliptra` | 2022 | `tpm` | security.ts | GitHub `chipsalliance/Caliptra` README (OCP inception, CHIPS Alliance implementation, data centre SoCs, identity, measured boot and attestation) and October 2022 OCP Global Summit announcement by AMD, Google, Microsoft and NVIDIA |
| `slsa` | 2021 | `sigstore` | security.ts | `slsa.dev/`, `slsa.dev/spec/v1.0/`, `slsa.dev/blog/` (v1.2 released 24 November 2025), GitHub `slsa-framework/slsa` (`created_at` 10 March 2021) and OpenSSF coverage of 2021 launch and April 2023 v1.0 |
| `apple-c1` | 2025 | `apple-a4` | processors.ts | Apple Newsroom press release (19 February 2025, iPhone 16e, first Apple-designed cellular modem, 5G, Apple silicon efficiency) and Wikipedia `Apple silicon` (`Apple C1` redirects to `Apple silicon#Apple C1`) |
| `lance` | 2022 | `parquet` | data-stores.ts | `lance.org/` and GitHub `lance-format/lance` metadata and README (`created_at` 7 July 2022, Apache-2.0, Rust, Arrow-compatible multimodal lakehouse format, fast random access, vector and full-text search, zero-copy versioning) |
| `incus` | 2023 | `cgroups` | operating-systems.ts | `linuxcontainers.org/incus/announcement/` (7 August 2023, LXD fork created by Aleksa Sarai, initial maintainers Christian Brauner, Serge Hallyn, Stephane Graber and Tycho Andersen) and `linuxcontainers.org/incus/introduction/` (containers and VMs via a single REST API) |
| `grpo` | 2024 | `rlhf` | frontier.ts | arXiv `2402.03300` (DeepSeekMath, submitted 5 February 2024, 11 authors led by Zhihong Shao, section 4.1.1 describing GRPO replacing the PPO value model with group score baselines) and arXiv `2501.12948` (DeepSeek-R1 section 2.2.1 using GRPO) |

All five Wikipedia titles (`Glibc`, `OpenSSH`, `LowRISC`, `Apple silicon`, `Policy gradient method`) resolved in one batched MediaWiki API request (`redirects=1`, HTTP 200, no 429). `Caliptra` has no English Wikipedia article, `Incus` is an article about the ear bone, `SLSA` is an unrelated disambiguation page, and `Lance` has no standalone article for the format, so `caliptra`, `lance`, `incus` and `slsa` are left without titles.

## Skipped

- `DuckLake` (`agents/inbox/2026-12-31.md`): already added on unmerged branch `agents/lineage-curator-2026-12-29-2` (and `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2`) as `ducklake`. Left in `agents/inbox/2026-12-31.md` with a `skipped:` note.
- `Garnet` (`agents/inbox/2026-12-31.md`): already added on unmerged branch `agents/lineage-curator-2026-12-29-2` (and `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2`) as `garnet`. Left in `agents/inbox/2026-12-31.md` with a `skipped:` note.

## Changes from the inbox

- `glibc`: set year to `1988` rather than `1987` to match both `gnu.org/software/libc/` ("started circa 1988") and `sourceware.org/glibc/wiki/Glibc Timeline` (`1988-01-01`, Roland McGrath). Omitted the unverified Ulrich Drepper mention from the summary.
- `apple-c1`: trimmed the summary to facts confirmed directly in Apple's 19 February 2025 Newsroom announcement, omitting unverified band and Qualcomm claims from the inbox.
- `incus`: listed Aleksa Sarai first in `CREATORS`, matching `linuxcontainers.org/incus/announcement/`, which credits him as the fork's creator alongside the four original LXD maintainers.
- `slsa`: updated the latest version noted in the summary to 1.2 (24 November 2025), verified on `slsa.dev/blog/`.
- `grpo`: tightened the summary to match section 4.1.1 of arXiv `2402.03300` (dropping the unverified "halves memory overhead" figure in favour of the paper's description of foregoing a separate value model).

## For a human to look at

- `opentitan` points to `LowRISC`, `apple-c1` points to `Apple silicon`, and `grpo` points to `Policy gradient method`, because each topic currently redirects to a section of that broader Wikipedia article rather than having its own standalone page.
- `slsa` sits under `sigstore` as proposed in the inbox because both are 2021 OpenSSF software supply chain standards whose workflows pair SLSA provenance with Sigstore signing, though SLSA is a companion framework rather than a direct fork of Sigstore.
- `incus` sits under `cgroups` as proposed in the inbox because neither LXC nor LXD is in the tree yet.

Type check (`tsc --noEmit`) and the full test suite (15 files, 313 tests) pass.
