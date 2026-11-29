# Lineage curator, 2026-11-29, second run

Branch `agents/lineage-curator-2026-11-29-2`, built on the unmerged `agents/lineage-curator-2026-11-29` (which already stacks on `agents/lineage-curator-2026-11-28-2` and `agents/tech-scout-2026-11-29`), with the unmerged `agents/tech-scout-2026-11-29-2` merged in so its inbox could be read. 5 nodes added (1,193 to 1,198 on the stacked base). Type check clean and all 170 tests pass. The worst link in the layout precision test went from 4.6e-10 to 3.8e-10, so this run leaves more room than it found.

## How the nodes were chosen

The layout precision test (`toBeCloseTo(1.1, 9)`, a tolerance of 5e-10) still decides what fits, as the morning report warned. I confirmed 25 candidates against their articles, then added them in memory one at a time in inbox order (oldest file first), keeping each only if the worst link stayed under 4.9e-10, and repeated the pass over the dropped ones until nothing changed. Five fit. Every other confirmed entry made the error worse on its own (6e-10 to 1.8e-9) and stays in the inbox with a `queued:` note.

## Added

Sources: two batched Wikipedia requests for the full wikitext of 26 articles (14 and 12 titles, five seconds apart), plus one earlier batch of plain extracts that only returned one article, and a last title check of the five stored titles. All 200, no 429. Every stored title resolves directly, with no redirect.

| Node | Parent | Year | Inbox |
| --- | --- | --- | --- |
| `tcl` | `scripting` | 1988 | `2026-11-29.md` |
| `reactos` | `windows-nt` | 1998 | `2026-11-29.md` |
| `universal-hashing` | `hash-table` | 1977 | `2026-11-29-web-reader.md` |
| `openapi` | `json` | 2011 | `2026-11-29-2.md` |
| `tauri` | `electron` | 2020 | `2026-11-29-2.md` |

Titles and creators are in new lines at the end of `WIKI_TITLES` and `CREATORS`. No portraits touched.

## Changes from the inbox

- Tcl: Berkeley added, which the morning run confirmed. Origin USA.
- ReactOS: summary now says it grew out of a 1996 project to clone Windows 95 (FreeWin95), as the History section says; the 1998 partial release is the infobox date.
- Universal hashing: era `micro` rather than `modern`, since 1977 sits in the microprocessor span. The creators are `Larry Carter` and `Mark N. Wegman`, the names in the 1977 citation in the article; `Mark N. Wegman` has his own article, `J. Lawrence Carter` does not. Poly1305-AES left out of the summary (UMAC is the one the article discusses at length).
- OpenAPI: the SmartBear handover dropped; the article says it became a separate project in 2015 under the OpenAPI Initiative at the Linux Foundation, which is what the summary says.
- Tauri: kept as the scout wrote it, with first release June 2020 from the infobox.

## Skipped

- Apache HTTP Server and nginx (`2026-11-29-2.md`): already in the tree as `apache-http` and `nginx` in `web-platform.ts`.
- KeePass and Bitwarden: no honest parent. A password manager does not descend from `password-hashing`, and the tree has no password manager node.

## Queued, not skipped

Confirmed against their articles but each one breaks the precision test: FreeDOS, Haiku, PipeWire, Apache Airflow, Apache Beam, Dask, Polars, Triton, Mojo, Gleam, AWS Graviton (`2026-11-29.md`); Caddy, Podman, Flatpak, Meson, ROCm, TiDB, Hugging Face, Ollama, Tailscale (`2026-11-29-2.md`). Corrections I would make when they go in: Gleam's OTP sentence and ROCm's "CUDA like" are not in the articles; Mojo 1.0 is not described as an open source release; Podman's first release is 2018 (v0.3.5), 1.0 on 16 January 2019.

## For a human

- The precision test is now the only thing holding back about twenty confirmed nodes. It needs a `code-health` look (a relative tolerance, or better numerics in `hyperbolicDistance` near the edge of the ball) before the next data run.
- This branch stacks on three waiting branches. Merge `agents/lineage-curator-2026-11-28-2`, `agents/tech-scout-2026-11-29`, `agents/lineage-curator-2026-11-29` and `agents/tech-scout-2026-11-29-2` first; if any curator branch below it is rejected, this one needs a rebuild.
