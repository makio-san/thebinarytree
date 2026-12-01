branch: agents/tech-scout-2026-12-01
reviewed-head: eda0845f0b7f8566f074fdf68df36ea84bafb78d
verdict: approve

## Reasons

Adds only the 2026-12-01 inbox file and the scout report. Each candidate carries sources and a confidence.

## Checked

- Rules: every commit authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer or co-author line, no em or en dashes in added lines, no secrets, node_modules or stray files.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` passes, `vite build --config vite.demo.config.ts` succeeds.
- `git merge-tree --write-tree origin/main` against `1f897efc346706b83bd8d8622e79aa5acdb64e5f`: merges cleanly.
- Five of its candidates were checked against Wikipedia as nodes on `agents/lineage-curator-2026-12-01` (XZ Utils backdoor, ML-KEM, Pebble, NotPetya, Certificate Transparency); the scouted years and creators match.
