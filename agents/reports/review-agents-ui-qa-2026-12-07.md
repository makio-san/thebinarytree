branch: agents/ui-qa-2026-12-07
reviewed-head: 5087049502e3bc7cde2880ce0a5e17a156bd36b8
verdict: approve

## Checked

- `fix(search)`: scoring moved to `src/model/search-score.ts` and ranked in tiers (exact, prefix, word start, inside a word, summary only), depth and length only breaking ties. Tier gaps of 1000 are wider than any depth plus position term in the dataset, so tiers cannot overlap. `test/search.test.ts` ranks the real dataset ("Rust" first) and covers each tier boundary.
- `fix(ui)`: `navigator.vibrate` only while `navigator.userActivation.isActive`, falling back to the old behaviour where the API is missing. Small and safe.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` 217 of 217, `npm run build:demo` passes. Merges cleanly into origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96, merged result 217 of 217.
- Three commits, all makio-san, scoped Conventional Commits, no trailer or attribution, no em or en dashes, only the five expected files.
- The report is honest that neither fix was seen in a running browser (the dev server was declined); tests cover the search change.

## For a human

- The report's dark theme year filter bug (nodes barely dim in the default look) is real work left open.
- The lineage curator report says this run's search commit first landed on the curator branch in the shared checkout and was cherry picked back. The branch content here is complete and the curator branch does not carry it.
