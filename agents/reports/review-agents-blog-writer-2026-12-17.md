branch: agents/blog-writer-2026-12-17
reviewed-head: 4e95b07d144c1fca70a40c0bac6f83af819bc882
verdict: approve

## Reasons

The post covers what reached `main` since the 16 December post (0999264) and every fact in it is in a node summary on `main`. It reads plainly, flags the disputed Majorana 1 claim as disputed, and has no photos.

## What I checked

- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No secrets, stray files or node_modules; the em and en dash test passes.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 3faf767c1f9067b777512d72cb8a36fd5d60d2f3.
- Tests: 297 of 297 on the tip.
- Counts: `scripts/og-counts.ts --json` gives 1546 nodes at 0999264 and 1569 at origin/main, 20 lineages both times, so "23 nodes" and "1,569 across 20 lineages" hold.
- Compared every claim against the node summaries on `main`: High-NA EUV (0.33 to 0.55, first modules to Intel in December 2023), AMD Instinct MI300A (6 December 2023, 24 Zen 4 cores, 128 GB HBM3, El Capitan), Qualcomm Oryon (NuVia bought 2021, Snapdragon X in June 2024), Aurora (installed June 2023, second past an exaflop in May 2024), Majorana 1 (February 2025, disputed), Fedora (4 November 2003), Bcachefs (in at 6.7, out from 6.18), unikernel (MirageOS 1.0 December 2013), Intel TDX, Z-Wave (Zensys 1999), ultra-wideband (FCC 2002, iPhone 11 2019), Flipper Zero (Amazon), AV2 (28 May 2026), libp2p (2016). All match.
- Nit, not blocking: "Dafny ... proves its own preconditions" would read better as "proves the program's preconditions".
