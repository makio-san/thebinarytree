# Lineage curator, 2026-12-31 (second run)

Branch `agents/lineage-curator-2026-12-31-2`, cut from unmerged `origin/agents/tech-scout-2026-12-31-2` (`2059727`, cleanly one commit ahead of `main` at `bd5ab0c`). Eleven nodes added, none skipped.

## Which inbox files

Older open inbox files on `main` are either already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, and `2026-12-27.md`) or contain only `skipped:` entries. Today's merged `web-reader-2026-12-31` run added no inbox file. I processed the newest unmerged tech-scout inbox, `agents/inbox/2026-12-31-2.md` (11 entries), and archived it to `agents/inbox/done/2026-12-31-2.md`. Before writing, all eleven ids were checked against `src/data/` and against the diffs of all unmerged agent branches with no duplicates found.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `ascon` | 2014 | `aes` | security.ts | `csrc.nist.gov/pubs/sp/800/232/final` (NIST SP 800-232 published August 2025, selected 2023, designed by Dobraunig, Eichlseder, Mendel and Schläffer), Wikipedia `Ascon (cipher)` (published 2014, lightweight authenticated cipher and hash family) |
| `displayport-2-1` | 2022 | `displayport` | peripherals.ts | `vesa.org/featured-articles/vesa-releases-displayport-2-1-specification/` (released 17 October 2022, supersedes DP 2.0, USB4/USB Type-C common PHY alignment and tunnelling, mandatory DSC and Panel Replay, UHBR/DP80) and Wikipedia `DisplayPort` |
| `google-axion` | 2024 | `arm-neoverse` | processors.ts | `cloud.google.com/blog/products/compute/introducing-googles-new-arm-based-cpu` (unveiled 9 April 2024, first custom general-purpose Arm data centre CPU, C4A instances) and Wikipedia `Google Axion` (Arm Neoverse V2 cores, GA October 2024) plus Google Cloud Titanium offload documentation |
| `apache-datafusion` | 2017 | `apache-arrow` | data-stores.ts | `datafusion.apache.org/` (Rust extensible query engine on Apache Arrow), GitHub `apache/datafusion`, and Wikipedia `Apache DataFusion` (authored by Andy Grove in 2017, donated to Apache Arrow February 2019, ASF top-level project April 2024) |
| `evo-2` | 2025 | `mamba` | frontier.ts | `arcinstitute.org/news/blog/evo2` (released 19 February 2025 by Arc Institute and NVIDIA with Stanford, UC Berkeley and UCSF, over 9.3 trillion nucleotides across all domains of life) and GitHub `ArcInstitute/evo2` README (StripedHyena 2 architecture, 1 million base pair context at single-nucleotide resolution) |
| `spiffe` | 2017 | `zero-trust` | security.ts | `spiffe.io/` and `spiffe.io/docs/latest/spiffe-about/overview/` (short-lived X.509 and JWT SVIDs, SPIRE implementation), GitHub `spiffe/spiffe` (`created_at` 7 August 2017) and CNCF September 2022 graduation coverage (Joe Beda, Evan Gilman, Andrew Harding) |
| `cilium` | 2015 | `ebpf` | operating-systems.ts | `cncf.io/announcements/2023/10/11/cloud-native-computing-foundation-announces-cilium-graduation/` (graduated 11 October 2023, eBPF CNI and sidecarless service mesh, Thomas Graf co-founder), GitHub `cilium/cilium` (`created_at` 16 December 2015) and Wikipedia `Cilium (computing)` (authors Thomas Graf, Daniel Borkmann, André Martins, Madhusudan Challa) |
| `knative` | 2018 | `kubernetes` | networks.ts | `knative.dev/`, GitHub `knative/serving` (`created_at` 24 January 2018, scale-to-zero request-driven compute) and CNCF graduation coverage (launched by Google and partners in 2018, CloudEvents event routing, graduated October 2025) |
| `kubeflow` | 2017 | `kubernetes` | networks.ts | GitHub `kubeflow/kubeflow` metadata and README (`created_at` 30 November 2017, modular Kubernetes-native AI/ML platform), Wikipedia `Kubeflow` (notebooks, pipelines, training operator, KServe) and CNCF August 2026 graduation coverage |
| `qdrant` | 2021 | `faiss` | frontier.ts | `qdrant.tech/about-us/` (Andrey Vasnetsov and André Zayarni, built in Rust after evaluating libraries including FAISS, formally established in 2021), GitHub `qdrant/qdrant` metadata and README (`created_at` 30 May 2020, v0.2.0 in April 2021, HNSW and payload filtering) |
| `cue` | 2019 | `yaml` | tools.ts | `cuelang.org/docs/about/` and `cuelang.org/docs/concept/the-logic-of-cue/` (roots in Google's GCL for Borg, types and values merged into a lattice via graph unification) and GitHub `cue-lang/cue` commits by Marcel van Lohuizen in May 2019 |

All six Wikipedia titles (`Ascon (cipher)`, `DisplayPort`, `Google Axion`, `Apache DataFusion`, `Cilium (computing)`, `Kubeflow`) resolved in one batched MediaWiki API request (`redirects=1`, HTTP 200, no 429). `Evo 2`, `SPIFFE`, `Knative`, `CUE (programming language)` and `CUE (language)` do not exist on English Wikipedia, and `Qdrant` redirects only to the generic `Vector database` article, so `evo-2`, `spiffe`, `knative`, `qdrant` and `cue` are left without titles.

## Skipped

None. All eleven entries in `agents/inbox/2026-12-31-2.md` were confirmed against primary sources and added.

## Changes from the inbox

- `apache-datafusion`: added the standalone Wikipedia article `Apache DataFusion` (listed as `none` in the inbox), verified via the MediaWiki API.
- `cilium`: added co-authors `Daniel Borkmann`, `André Martins` and `Madhusudan Challa` alongside `Thomas Graf` in `src/data/creators.ts`, matching the Wikipedia `Cilium (computing)` infobox and December 2015 repository history.
- `knative`: corrected the CNCF graduation month in the summary from September 2025 to October 2025 to match CNCF's October 2025 graduation announcement.
- `displayport-2-1`: tightened the summary to facts verified directly in VESA's 17 October 2022 announcement and UHBR20 specification (mandated DSC and Panel Replay, USB4 PHY alignment, 80 Gbps across four lanes), dropping the unverified 4K 240 Hz and multi-monitor 8K marketing claim.
- `qdrant`: noted both Andrey Vasnetsov's May 2020 GitHub origin and the 2021 formal establishment with André Zayarni in the summary, keeping `2021` as the node year to match `qdrant.tech/about-us/` and the first tagged releases.

## For a human to look at

- `displayport-2-1` shares the `DisplayPort` Wikipedia title with its parent `displayport`, following the same convention as `hbm4` (`High Bandwidth Memory`) and `pcie-7` (`PCI Express`).
- `evo-2` sits under `mamba` as proposed in the inbox because `mamba` is currently the tree's sub-quadratic sequence-model node and neither Hyena nor the unmerged Bioinformatics branch is on `main` yet.
- Five entries (`displayport-2-1`, `google-axion`, `evo-2`, `knative`, `kubeflow`) have no individual human creator entries in `src/data/creators.ts`, matching the inbox and existing convention for multi-company standards and large consortium releases.

Type check (`tsc --noEmit`) and the full test suite (15 files, 318 tests) pass.
