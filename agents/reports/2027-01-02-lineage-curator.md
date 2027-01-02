# Lineage curator, 2027-01-02

Branch `agents/lineage-curator-2027-01-02`, cut from unmerged `origin/agents/tech-scout-2027-01-02` (`018fbd0`, cleanly two commits ahead of `main` at `201a4fb`). Ten nodes added, one skipped.

## Which inbox files

Older open inbox files on `main` are either already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, `2026-12-27.md`, and `2027-01-01-web-reader.md` which was reviewed and skipped on unmerged `agents/lineage-curator-2027-01-01-2`) or contain only `skipped:` entries. Today's `web-reader-2027-01-02` branch is still unmerged and left for once it reaches `main`. I processed the newest unmerged tech-scout inbox, `agents/inbox/2027-01-02.md` (11 entries), archived the 10 confirmed entries to `agents/inbox/done/2027-01-02.md`, and kept the duplicate entry in `agents/inbox/2027-01-02.md` with a `skipped:` note. Before writing, all candidate ids were checked against `src/data/` and against the diffs of all unmerged agent branches with no collisions.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `amd-sev-snp` | 2021 | `amd-zen` | processors.ts | AMD SEV-SNP and 3rd Gen EPYC 7003 "Milan" launch coverage (March 2021, Zen 3, Reverse Map Table hardware memory integrity protection) |
| `lancedb` | 2023 | `lance` | data-stores.ts | GitHub `lancedb/lancedb` (`created_at` 28 February 2023) and `lancedb/lance` (`created_at` 7 July 2022) metadata and READMEs, plus LanceDB Apache 2.0 public launch coverage (May 2023, co-founders Chang She and Lei Xu) |
| `apache-hudi` | 2016 | `parquet` | data-stores.ts | GitHub `apache/hudi` metadata (`created_at` 14 December 2016) and Uber / Apache Software Foundation history (created in 2016 at Uber by Vinoth Chandar as Hoodie, open-sourced 2017, Apache top-level project May 2020) |
| `surrealdb` | 2022 | `nosql` | data-stores.ts | GitHub `surrealdb/surrealdb` metadata (`created_at` 9 December 2021) and README, plus SurrealDB public launch coverage (2022, co-founders Tobie Morgan Hitchcock and Jaime Morgan Hitchcock, rewritten in Rust) |
| `automerge` | 2017 | `crdt` | data-stores.ts | GitHub `automerge/automerge-classic` (`created_at` 19 April 2017, original JS implementation) and `automerge/automerge` (`created_at` 26 December 2019, Rust rewrite) metadata and READMEs, plus Martin Kleppmann's JSON CRDT and local-first software publications |
| `talos-linux` | 2019 | `kubernetes` | networks.ts | GitHub `siderolabs/talos` metadata (`created_at` 3 November 2017) and README, plus Talos Systems / Sidero Labs history (creator Andrew Rynhard, unveiled in beta in 2019 as an immutable gRPC-managed Kubernetes Linux OS) |
| `kata-containers` | 2017 | `containerd` | networks.ts | GitHub `kata-containers/kata-containers` metadata (`created_at` 7 December 2017) and OpenStack Foundation launch coverage (December 2017, merging Intel Clear Containers and Hyper.sh runV) |
| `lerobot` | 2024 | `ros` | robotics.ts | GitHub `huggingface/lerobot` metadata (`created_at` 26 January 2024) and README, plus Hugging Face LeRobot launch coverage (2024, led by Remi Cadene, PyTorch imitation and reinforcement learning) |
| `oblivious-http` | 2024 | `http-3` | networks.ts | Wikipedia `Oblivious HTTP` and IETF RFC 9458 coverage (published January 2024 by Martin Thomson and Christopher A. Wood, relay proxy and HPKE over Binary HTTP) |
| `view-transitions-api` | 2023 | `css` | web-platform.ts | GitHub `w3c/csswg-drafts` `css-view-transitions-1/Overview.bs` (editors Tab Atkins-Bittner, Jake Archibald and Khushal Sagar), `mdn/content` `View_Transition_API/index.md` and `mdn/browser-compat-data` `Document.startViewTransition` (Chrome 111, Safari 18, Firefox 144, Baseline Newly Available October 2025) |

All candidate Wikipedia titles were checked in one batched MediaWiki API request (`redirects=1`, HTTP 200, no 429). `Oblivious HTTP` resolved to a dedicated article (`pageid: 79378523`). `AMD SEV` and `Secure Encrypted Virtualization` redirect only to a section of `Zen (first generation)`, and `Apache Hudi`, `SurrealDB`, `Automerge`, `LanceDB`, `Talos Linux`, `Kata Containers`, `LeRobot`, `View Transitions API` and `View Transition API` have no English Wikipedia articles, so those nine nodes are left without titles.

## Skipped

- **Intel TDX** (`agents/inbox/2027-01-02.md`): Already present on `main` as `intel-tdx` ("Intel Trust Domain Extensions", 2023) under `confidential-computing` in `src/data/branches/security.ts`, with Wikipedia title `Trust Domain Extensions` in `src/data/wiki.ts`. Kept in `agents/inbox/2027-01-02.md` with a `skipped:` note.

## Changes from the inbox

- `lancedb`: placed under existing node `lance` (added in `src/data/branches/data-stores.ts` on 2026-12-31 under `parquet`) instead of directly under `parquet`, because LanceDB is built directly on the Lance columnar format; set year to 2023 to match the February 2023 repository creation and May 2023 Apache 2.0 public launch of LanceDB (while keeping 2022 on `lance` for the Lance format).
- `amd-sev-snp`: noted the Reverse Map Table mechanism in the summary.
- `apache-hudi`, `automerge`, `talos-linux`, `oblivious-http`, `view-transitions-api`: tightened release dates and provenance details to match the opened primary sources (May 2020 Apache TLP graduation for Hudi, April 2017 original repository and later Rust rewrite for Automerge, Talos Systems renaming to Sidero Labs for Talos Linux, Binary HTTP framing for Oblivious HTTP, March 2023 Chrome 111 and Firefox 144 Baseline milestone for View Transitions API).

## For a human to look at

- `amd-sev-snp` sits under `amd-zen` in `processors.ts` as proposed in the inbox alongside other Zen silicon features, whereas `intel-tdx` sits under `confidential-computing` in `security.ts`; both placements are defensible, though a human may prefer grouping confidential VM extensions together.
- `oblivious-http` sits under `http-3` in `networks.ts` as proposed in the inbox alongside recent HTTP extensions such as `webtransport`, though RFC 9458 operates over Binary HTTP and HPKE independent of HTTP/3.
- `lerobot` sits under `ros` in `robotics.ts` as proposed in the inbox to group open-source robotics software frameworks; unmerged `agents/lineage-curator-2027-01-01-2` also adds `ros-2` under `ros`, which `branch-fixer` will reconcile if that branch merges first.
- Two entries (`amd-sev-snp`, `kata-containers`) have no individual human creator entries in `src/data/creators.ts`, matching the inbox and existing convention for corporate hardware extensions and multi-company foundation projects.

Type check (`tsc --noEmit`) and the full test suite (15 files, 323 tests) pass.
