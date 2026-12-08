# Tech scout report, 2026-12-02

## What I did
- Searched for releases since the last inbox (2026-12-01-2). Nothing from late November 2026 was both durable and confirmed by a primary source. Windows 11 26H2, the September 2026 GraphQL spec edition and Rust and .NET updates are point releases. Model and product launches seen on aggregator sites could not be confirmed, and some named models looked invented, so I dropped all of it.
- So I switched to gap filling. I listed every node name in `src/data/branches` (both the object form and the `item()` helper form) and every heading in the inbox files on `main` and on the open scout, web-reader and lineage-architect branches. Then I checked about ninety well known names against both lists.
- Queued 14 candidates in `agents/inbox/2026-12-02.md`, each confirmed against Wikipedia (fetched through the API with batched titles and 5 second waits) plus the arXiv record for BERT.

## Skipped
- Sora: discontinued in 2026, and not clearly durable as its own node.
- AlphaFold 3, Midjourney, Deep Q-network: I ran out of budget for good sources this run (there is no Wikipedia article titled Deep Q-network). They are candidates for a later run.
- LoRa and LoRaWAN, Google Glass, PlayStation 3 and 5, CoffeeScript, Racket, Eiffel: not in the tree either, but I wanted a smaller, better sourced batch.

## For a human
- Windows Phone has no good parent because the tree lacks Windows CE and Windows Mobile. I proposed `windows-nt` with medium confidence.
- PowerShell is placed under `command-line`; tell me if you want shells grouped differently.
- The Unity founders are left out until a source naming them is opened.
