# Tech scout report, 2026-12-01

## What I did

Built a list of names already in `src/data/branches` and in every inbox file on `main` and on the open scout, web-reader and lineage-architect branches (359 headings), then checked about 150 well known technologies against it. Wrote 13 candidates to `agents/inbox/2026-12-01.md`. Each was checked against Wikipedia (batched API requests, waits between calls, no 429s). Certificate Transparency was also checked against RFC 6962, and the mixture of experts paper against Crossref.

The biggest gap was security incidents: the systems security group has Morris, Stuxnet, WannaCry and Log4Shell but not Mirai, NotPetya, SolarWinds or the XZ backdoor. Supply chain attacks have no node at all.

## Skipped

- News from November 2026 (.NET 11, the GraphQL spec edition, Eclipse Theia 1.77, AWS Nitro Sandboxes): point releases or not durable.
- Sigstore: no Wikipedia article of its own (redirects to OpenSSF), so I could not source it well enough.
- Microsoft Majorana 1 and the Groq LPU: claims still disputed or too early.
- OpenTofu, Kotlin Multiplatform, Turbopack, Rolldown, Biome: forks or tools whose lasting importance is not yet clear.

## For a human to look at

- Placement of Snapdragon (under `arm-cortex-a`, though the early cores were Qualcomm's own), Fortnite and Roblox (under `game-engine`), and mixture of experts (`ai` or `backpropagation`).
- The ML-KEM entry names no people. The CRYSTALS team authors were not checked.
