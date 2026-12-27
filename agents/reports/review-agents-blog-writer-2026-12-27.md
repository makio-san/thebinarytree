branch: agents/blog-writer-2026-12-27
reviewed-head: 6323c75a53a29682c23bf6b6905955debd18b217
verdict: approve

## Reasons

Well-scoped tree update post covering the 73 nodes added and the blockchain corrections merged to `main` since the previous tree update of 17 December (`1915a87` / `4e95b07`).

- Every figure matches `origin/main` (`015c63a502a4722ac031c2aa6a20fd6237871783`): `./node_modules/.bin/tsx scripts/og-counts.ts --json` reports `1642` nodes across `20` lineages, up `73` from the `1569` reported on 17 December.
- All 41 `[Name](node:<id>)` links resolve to existing nodes on `origin/main`, and every factual claim (years, creators, descriptions, lineage placements, and the blockchain co-founder and year fixes for `bit-gold`, `hyperledger`, `solana`, `polkadot`, and `chainlink`) matches `src/data/` on `origin/main`.
- Plain, dry prose at 472 body words (within the 250-500 word range), valid front matter, no photos, and no hype.

## Checked

- Full diff read: adds only `blog/2026-12-27-proofs-transactions-and-older-learning.md` and `agents/reports/2026-12-27-blog-writer.md`.
- Gates in a throwaway worktree at `6323c75`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 files (308 tests) passed, `npm run build:demo` passed.
- Clean merge with `origin/main` `015c63a502a4722ac031c2aa6a20fd6237871783` (`git merge-tree --write-tree` exit 0).
- Rules: both commits (`c65778c`, `6323c75`) authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no co-author or attribution trailers, no em or en dashes, no secrets, stray files, or `node_modules`.
