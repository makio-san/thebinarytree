branch: agents/blog-writer-2026-12-10
reviewed-head: bef000d0984fdb88eccdfce9c3548d625e10a1be
verdict: approve

## Reasons

A plain post on what reached main since the 9 December post. Every claim checked against main; no photos, no hype. It supersedes `agents/blog-writer-2026-12-08`, which stays rejected.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` all passing and `build:demo` succeeds on the tip and again on the tip merged with origin/main c38add4b7ca1b0659502a2c20b32e35d57797158. 244 tests.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Counts: `scripts/og-counts.ts --json` gives 1,322 nodes at 1fd68f7 and 1,394 nodes and 20 lineages on origin/main c38add4b7ca1b0659502a2c20b32e35d57797158, matching the post's "72 nodes" and "1,394 across 20 lineages".
- All 61 `node:` links resolve to nodes on main, and every year the post gives matches the node's year (Dropout 2012, batch normalization 2015, BLAS 1979, LAPACK 1992, MPI 1994, Project Gutenberg 1971, Archie 1990, Slashdot 1997, Flickr 2004, Reddit 2005, HTTP cookie 1994, and so on).
- Dated details matched against the summaries on main: GeoCities November 1994, WikiWikiWeb 25 March 1995, chain-of-thought January 2022, RAG May 2020, ML-DSA August 2024, SHA-1 practical collision 2017, U-Net as the denoising network of diffusion models, vLLM paged attention cache.
- Changes only `blog/2026-12-10-model-plumbing-and-the-early-web.md` and its report.
