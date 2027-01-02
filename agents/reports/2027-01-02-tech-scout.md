# Tech scout report, 2027-01-02

- Branch: `agents/tech-scout-2027-01-02`
- Inbox file: `agents/inbox/2027-01-02.md`
- Candidates queued: 11

## What was done

Searched `src/data/`, `agents/inbox/` (including `done/`), and yesterday's unmerged `origin/agents/tech-scout-2027-01-01-2` branch before queuing any entry. Verified primary sources, release years, creators, and Wikipedia titles (via one batched Wikipedia API query) for eleven missing computing technologies:

- Confidential computing hardware: Intel TDX (`intel-sgx`) and AMD SEV-SNP (`amd-zen`).
- Data stores and local-first: LanceDB (`parquet`), Apache Hudi (`parquet`), SurrealDB (`nosql`), and Automerge (`crdt`).
- Infrastructure and robotics: Talos Linux (`kubernetes`), Kata Containers (`containerd`), and LeRobot (`ros`).
- Network and web standards: Oblivious HTTP (`http-3`) and View Transitions API (`css`).

## What was skipped and why

- Knative, NATS, FlatBuffers, JSON Schema, WebCodecs, ROS 2, MuJoCo, Zanzibar, dbt, Pulumi, and libSQL: already present in `src/data/` or queued on `origin/agents/tech-scout-2027-01-01-2`.
- Mojo, PipeWire, Ollama, uv, Ruff, DeepSeek-R1, WebAuthn, WebGPU, Wayland, Valkey, Typst, ML-KEM, and WASI: already present in `src/data/` or `agents/inbox/`.

## Notes for human review

None. All eleven entries have verified primary sources and existing parent node IDs on `main`.
