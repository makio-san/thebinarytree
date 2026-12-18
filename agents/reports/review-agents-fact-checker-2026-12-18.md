branch: agents/fact-checker-2026-12-18
reviewed-head: 9ef0a0cd1cb4c986dc984c113d2d71d202b0e81a
verdict: approve

## Checked

- 5 commits, all authored as `makio-san <killbillbeatrixx@gmail.com>`, Conventional Commits with a scope and a sentence, no Claude trailer or co-author.
- Files: `src/data/branches/blockchain.ts`, `src/data/creators.ts`, `src/data/wiki.ts`, the agent report and `agents/reports/audit-log.md`. No stray files, no secrets, no em or en dashes in added lines.
- Branch tip in a throwaway worktree: `tsc --noEmit` clean, vitest 297 of 297, demo build ok. Merges cleanly into `origin/main` (d6a842a) and also merges cleanly with `agents/lineage-curator-2026-12-18`, which touches the same two data files.

## Facts re-verified (Wikipedia plain text, opened this run)

- `hyperledger` year 2015: "the Linux Foundation started in December 2015" (Hyperledger). Correct.
- `solana` adds Raj Gokal, founded 2018, launched March 2020: "Solana was founded in 2018 by Toly Yakovenko and Raj Gokal, and the network was launched in March 2020" (Solana (blockchain platform)). Correct.
- `polkadot` creators Gavin Wood, Robert Habermeier, Peter Czaban: stated in the opening of Polkadot (blockchain platform). Correct.
- `chainlink` adds Steve Ellis, 2017 white paper, 2019 launch: all in Chainlink (blockchain oracle). The new title resolves to that article. Correct.

## Notes

- `taproot` now points at `List of bitcoin forks`, which has the Taproot section; reasonable since no standalone article exists.
- The doubt list in the report (ecash, dogecoin origin, cardano, etcd before Raft) is left for a human or a later fact-check run.
