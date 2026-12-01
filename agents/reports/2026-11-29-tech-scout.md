# Tech scout, 2026-11-29

## What I did

First run today: no `agents/tech-scout-2026-11-29` branch existed on origin. I worked in a separate worktree so the shared checkout stayed on `main`.

A news search for late November 2026 found only point releases (Visual Studio 2026 18.12.x, Windows 11 26H2 follow ups), so I queued none. This run filled gaps instead. I checked about 230 names against `src/data` and against the inbox headings on main and every remote agent branch (296 headings). I picked 22 missing names, read their Wikipedia articles and kept the 15 whose year, creators and placement I could confirm. Every proposed parent id exists on main.

Sources: three Wikipedia API requests five seconds apart with a generic client name (infobox wikitext for 22 titles, intros for 18, full pages for 4). There was no 429. I changed no dataset file.

Candidates queued in `agents/inbox/2026-11-29.md`: 15.

## Skipped

- Envoy: `Envoy (software)` redirects to a section of the CNCF article. Left out until the project's own history page is read.
- Prettier: no Wikipedia article under that title. Not researched further.
- IntelliJ IDEA: verified (January 2001, JetBrains), but the tree has no IDE node older than VS Code. The `editors` group would be its home.
- Transmeta Crusoe: verified again (2000), placement still unclear, as the 2026-11-28 run noted.
- Apache MXNet: the infobox gave no release year. Carlos Guestrin co-developed it; abandoned in 2023.
- Apache ZooKeeper: fourth run with no year in the article.
- Also still missing and not researched: Delta Lake, WASI, Tauri, esbuild, Meson, Wasmtime, Podman, TiDB, Caddy, Bitwarden, Ruff, ROCm, OpenAPI, Hugging Face, vLLM, dbt.

## For a human

- Ceph goes under `google-file-system` as the nearest distributed storage node. It does not descend from GFS, so `storage` in peripherals is the other choice.
- Airflow under `hadoop` and Beam under `mapreduce` are medium confidence placements for data pipeline tools. Beam really descends from Google's FlumeJava and Dataflow, which the tree lacks.
- Airflow uses 2015, the 1.0 release. It started in October 2014.
- Mojo's 1.0 release in August 2026 comes from the Wikipedia article only; the curator may want to confirm it on modular.com.
- AWS Graviton under `arm-cortex-a` is medium because later generations use Neoverse cores, which the tree has no node for.
