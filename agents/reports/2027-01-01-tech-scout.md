# Tech scout report, 2027-01-01

## What I did

Checked `src/data/`, `agents/inbox/` (including `done/`), and recent open agent branches (`origin/agents/web-reader-2026-12-31`, `origin/agents/lineage-curator-2026-12-31-2`), then queued 12 durable candidates in `agents/inbox/2027-01-01.md`:

- Cloud-native and container infrastructure: **Open Policy Agent** (2016), **containerd** (2015), **KubeVirt** (2016, CNCF Graduated Nov 2026), **Crossplane** (2018, CNCF Graduated Oct 2025), and **Linkerd** (2016).
- Databases: **Vitess** (2010) and **ScyllaDB** (2015).
- Web standards: **WebTransport** (2022, reached cross-browser Baseline in 2026 with Safari 26.4 support).
- AI and developer tooling: **QLoRA** (2023), **DSPy** (2023), **Pydantic** (2017), and **Buck2** (2023).

## What I skipped and why

- **Wi-Fi 7**, **Thunderbolt 5**, **PCIe 7.0**, **Valkey**, **InfluxDB**, **ActivityPub**, **OpenTelemetry**, **Kubeflow**, **Helm**, **Prometheus**, **Envoy**, **gRPC**, **GraphQL**, **Apache Iceberg**, **ClickHouse**, **Blackwell**, **DeepSeek**, **Qwen**, **WebAuthn**, **ML-KEM**, **CXL**, **Wayland**, **systemd**, **ZFS**, **Btrfs**: already present in `src/data/branches/` or `agents/inbox/done/`.
- **DuckLake**, **Garnet**, **SGLang**, **TigerBeetle**: already queued in recent inboxes and added on open `lineage-curator` / `branch-fixer` branches.
- **C++26**, **Zig 0.17**, **MySQL 8.4/9.x**, **PostgreSQL 19**: point/version releases or draft standards rather than distinct lineage nodes.
- **MoonBit**, **WebNN**: left for a future run to verify adoption milestones and primary documentation further.

## For a human to check

- `WebTransport` was previously skipped in December 2026 runs because Safari had not yet shipped it; with Safari 26.4 shipping support in 2026, it is now cross-browser Baseline and ready for curation under `http-3`.
- All parent ids (`kubernetes`, `docker`, `mysql`, `cassandra`, `http-3`, `lora`, `langchain`, `python`, `bazel`) were verified against `main`.
