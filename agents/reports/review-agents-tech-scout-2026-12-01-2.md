branch: agents/tech-scout-2026-12-01-2
reviewed-head: 76fba5481cedf60722d348f4d978d414f856956e
verdict: approve

## Reasons

Thirteen inbox candidates with sources, and the scout's report. Only `agents/inbox/2026-12-01-2.md` and `agents/reports/2026-12-01-2-tech-scout.md` change. Parents named are real ids. Uncertain items are marked (vLLM, Agent2Agent medium; Rust for Linux creators left unconfirmed).

## Checked

- Rules: every commit authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer or co-author line, no em or en dashes in added lines, no secrets, node_modules or stray files.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` passes, `vite build --config vite.demo.config.ts` succeeds. The branch is cut from the current `main`, so this is also the merged result.
- `git merge-tree --write-tree origin/main` against `25b56e0d72b35d61e9e445cf85519ad0d4b1ea98`: merges cleanly.
- Facts against Wikipedia opened today: GPT-5 launched 7 August 2025 in ChatGPT, Microsoft Copilot and the API (GPT-5); Typst by Laurenz Mädje and Martin Haug from master's theses at TU Berlin, compiler opened March 2023 (Typst); Rust for Linux started 2020, first Rust drivers in 6.8, no longer experimental December 2025 (Rust for Linux). All correct.
