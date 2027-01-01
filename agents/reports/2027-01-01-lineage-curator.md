# Lineage curator, 2027-01-01

Branch `agents/lineage-curator-2027-01-01`, cut from unmerged `origin/agents/tech-scout-2027-01-01` (`749dd46`, cleanly two commits ahead of `main` at `3c73488`). Twelve nodes added, none skipped.

## Which inbox files

Older open inbox files on `main` are either already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, and `2026-12-27.md`) or contain only `skipped:` entries. Today's `web-reader-2027-01-01` inbox is still on its own unmerged branch and will be processed once merged to `main`. I processed the newest unmerged tech-scout inbox, `agents/inbox/2027-01-01.md` (12 entries), and archived it to `agents/inbox/done/2027-01-01.md`. Before writing, all twelve ids were checked against `src/data/` and against the diffs of all unmerged agent branches with no duplicates found.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `open-policy-agent` | 2016 | `kubernetes` | networks.ts | GitHub `open-policy-agent/opa` metadata and README (`created_at` 28 December 2015, general-purpose policy engine, Rego language, CNCF graduation 4 February 2021) and CNCF/The New Stack coverage (started 2016 by Tim Hinrichs and Torin Sandall at Styra) |
| `containerd` | 2015 | `docker` | networks.ts | GitHub `containerd/containerd` metadata and README (`created_at` 13 November 2015, industry-standard container runtime, container lifecycle management, CNCF graduated) and CNCF announcements (begun at Docker in 2015, donated March 2017, graduated February 2019) |
| `kubevirt` | 2016 | `kubernetes` | networks.ts | GitHub `kubevirt/kubevirt` metadata and README (`created_at` 16 December 2016, Kubernetes virtualization extension using Custom Resource Definitions) and `cncf/toc#2359` (`[LEVEL CHANGE] KubeVirt Graduation`, closed 4 November 2026) |
| `crossplane` | 2018 | `kubernetes` | networks.ts | GitHub `crossplane/crossplane` metadata and README (`created_at` 8 September 2018, cloud-native control plane framework) and `cncf/toc#1948` (`[LEVEL CHANGE] Crossplane to Graduation`, closed 4 November 2025) plus Crossplane/Upbound history (Bassam Tabbara and Jared Watts) |
| `linkerd` | 2016 | `kubernetes` | networks.ts | GitHub `linkerd/linkerd` (`created_at` 13 January 2016), `linkerd/linkerd2` README (ultralight security-first Kubernetes service mesh), `linkerd/linkerd2-proxy` (Rust data-plane proxy) and CNCF graduation coverage (William Morgan and Oliver Gould at Buoyant, donated 2017, graduated July 2021) |
| `vitess` | 2010 | `mysql` | data-stores.ts | GitHub `vitessio/vitess` metadata and README (horizontally scalable MySQL clustering system, core of YouTube database infrastructure from 2011, wide external adoption from 2015) and CNCF coverage (created at YouTube in 2010 by Sugu Sougoumarane and Jiten Vaidya, open-sourced in 2012, CNCF graduated November 2019) |
| `scylladb` | 2015 | `cassandra` | data-stores.ts | Wikipedia `ScyllaDB` (co-founders Avi Kivity and Dor Laor at Cloudius Systems, released September 2015, C++ rewrite compatible with Apache Cassandra, Seastar shard-per-core framework) and GitHub `scylladb/scylladb` README |
| `webtransport` | 2022 | `http-3` | networks.ts | GitHub `w3c/webtransport` README, `mdn/content` `WebTransport_API/index.md` (multiplexed streams and UDP-like datagrams over HTTP/3 and QUIC without TCP head-of-line blocking) and `mdn/browser-compat-data` `api/WebTransport.json` (Chrome 97, Firefox 114, Safari 26.4) |
| `qlora` | 2023 | `lora` | frontier.ts | GitHub `artidoro/qlora` metadata and README (`created_at` 11 May 2023, arXiv `2305.14314`, University of Washington NLP group, 4-bit NormalFloat quantization, 65B model fine-tuning on a single 48 GB GPU) and arXiv citation (Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, Luke Zettlemoyer) |
| `dspy` | 2023 | `langchain` | frontier.ts | GitHub `stanfordnlp/dspy` metadata and README (Declarative Self-improving Python, arXiv `2310.03714` in October 2023, separating program structure from prompt templates and optimizing prompts and weights against metrics, authors led by Omar Khattab, Matei Zaharia and Christopher Potts) |
| `pydantic` | 2017 | `python` | languages.ts | GitHub `pydantic/pydantic` metadata (`created_at` 3 May 2017), earliest `v0.1` commits by Samuel Colvin, `v2.0.0` release (`2023-06-30`) and `pydantic/pydantic-core` (Rust core validation engine) |
| `buck2` | 2023 | `bazel` | tools.ts | GitHub `facebook/buck2` README and releases (first release `2023-04-13`, Meta's ground-up Rust successor to Buck, Starlark rules, language-agnostic core, Bazel Remote Execution API) and Wikipedia `Buck (software)` |

All candidate Wikipedia titles were checked in one batched MediaWiki API request (`redirects=1`, HTTP 200, no 429). `ScyllaDB` and `Buck (software)` resolved cleanly. `Open Policy Agent`, `KubeVirt`, `Crossplane (software)`, `Vitess`, `WebTransport`, `QLoRA`, `DSPy`, `Pydantic` and `Buck2` have no English Wikipedia articles (`Crossplane` is the crankshaft article), and `Containerd` and `Linkerd` redirect only to sections of the generic `Cloud Native Computing Foundation` article, so those ten nodes are left without titles.

## Skipped

None. All twelve entries in `agents/inbox/2027-01-01.md` were confirmed against primary sources and added.

## Changes from the inbox

- `crossplane`: corrected the CNCF graduation month in the summary from October 2025 to November 2025 to match `cncf/toc#1948` (closed 4 November 2025).
- `vitess`: corrected the open-sourcing year in the summary from 2015 to 2012 (matching CNCF history; 2015 was when external adoption by companies such as Slack and Square took off, per the `vitessio/vitess` README).
- `dspy`: added `Christopher Potts` alongside `Omar Khattab` and `Matei Zaharia` in `src/data/creators.ts`, matching the senior co-authors on both the DSP (2022) and DSPy (October 2023) papers cited in the `stanfordnlp/dspy` README.
- `buck2`: added the Wikipedia title `Buck (software)` (listed as `none` in the inbox), verified via the MediaWiki API; that article directly covers both Buck1 and Buck2.

## For a human to look at

- `open-policy-agent` sits under `kubernetes` as proposed in the inbox, alongside `kubeflow` and `knative`, though OPA is a general-purpose cloud-native policy engine used outside Kubernetes as well.
- `dspy` sits under `langchain` as proposed in the inbox to group LLM application frameworks together, though DSPy is a declarative alternative to prompt-template frameworks like LangChain rather than a derivative of it.
- `buck2` sits under `bazel` as proposed in the inbox because Buck1 is not in the tree and Buck2 shares the Blaze/Starlark design lineage and Bazel Remote Execution API; it also uses the shared Wikipedia article `Buck (software)`.
- Four entries (`containerd`, `kubevirt`, `webtransport`, `buck2`) have no individual human creator entries in `src/data/creators.ts`, matching the inbox and existing convention for standards and multi-team corporate or community projects.

Type check (`tsc --noEmit`) and the full test suite (15 files, 318 tests) pass.
