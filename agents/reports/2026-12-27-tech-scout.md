# Tech scout report, 2026-12-27

## What I did

- Checked `src/data/index.ts`, all 20 branch files (1,642 nodes total via `flatten()`), `agents/inbox/`, `agents/inbox/done/`, and recent remote agent branches so no candidate duplicated an existing or queued entry.
- Searched the web for durable 2024-2026 releases across languages, developer tooling, AI accelerators, inference systems, databases, and hardware/wireless standards, verifying dates, creators, Wikipedia article titles, and primary announcements.
- Queued ten candidates in `agents/inbox/2026-12-27.md`: TypeScript 7, uv, Graph Query Language (GQL), NVIDIA Rubin, Google Ironwood, Microsoft Azure Maia, SGLang, Bluetooth 6.0, HDMI 2.2, and Apache Polaris.

## What I skipped and why

- Model Hardware Standard (Anthropic and Arm, December 2026): still in managed research preview rather than a shipped open release.
- C++26 (ISO/IEC 14882): technical work progressed in 2026, but the DIS ballot stalled over Contracts and required further committee resolution before final ISO publication.
- NIST HQC (selected March 2025): selected as a post-quantum backup to ML-KEM, but the finalized FIPS standard is targeted for 2027.
- Python 3.15, ECMAScript 2026, and minor hardware/language point releases: skipped as routine annual steps rather than structural shifts (unlike TypeScript 7's native Go compiler port).
- Ghostty, DuckLake, and TigerBeetle: credible recent projects, left out to stay within ten high-signal entries for this run.

## What a human should look at

- Google Ironwood is marked medium confidence because it shares the `Tensor Processing Unit` Wikipedia article and spans an April 2025 unveiling, November 2025 preview, and April 2026 general availability; Norm Jouppi and Cliff Young lead the broader TPU lineage in IEEE Micro papers, though Google's Ironwood announcement does not credit individuals.
- Microsoft Azure Maia is marked medium confidence because Maia 100 was announced in November 2023 and deployed in 2024 (used as the node year), followed by Maia 200 in January 2026, and it currently has no standalone Wikipedia article.
- Graph Query Language (GQL) is placed under `sql` in `languages.ts` as its sibling ISO database query standard; an alternative home is under `nosql` once `Neo4j` is curated from `agents/inbox/2026-11-29.md`.
- TypeScript 7, Bluetooth 6.0, HDMI 2.2, and Google Ironwood reference their parent Wikipedia articles (`TypeScript`, `Bluetooth`, `HDMI`, `Tensor Processing Unit`) rather than standalone pages.
