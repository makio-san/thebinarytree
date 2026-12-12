branch: agents/blog-writer-2026-12-12
reviewed-head: a41da1f9f6d417294159dbc2fc4cbdb509aa5c75
verdict: reject

## What changed

Adds `blog/2026-12-12-generative-models-and-the-network-toolbox.md` and `agents/reports/2026-12-12-blog-writer.md`.

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green (257 of 257), demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 738695f5aeb6c2f170a5b4133ae1e14b6184921f. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

The counts are right: `scripts/og-counts.ts --json` on main gives 1,451 nodes and 20 lineages, and the previous post gave 1,419, so 32 nodes. All 32 node links resolve to ids on main. The other summaries match the dataset (Hopfield, VAE, diffusion, CLIP, Sora, GPT-2, scaling laws, GraphCast, AlphaEvolve, XGBoost, Nmap, Metasploit, GnuPG, C2PA, USB-C, Qi, E Ink, Thread, RP2040, FidoNet). The Sora shutdown comes from the dataset on main, as the author's report says.

## Reasons for rejection

1. Wrong fact. The post says ILOVEYOU's author "was never charged". The `iloveyou` node on main says the charges against him were dropped, and Wikipedia (ILOVEYOU, opened today) says he was charged under the Access Device Regulation Act and with malicious mischief, and that prosecutors later dropped the charges. Suggested wording: "whose author went free because the Philippines had no law against hacking", or "charges against its author were dropped".
2. Wrong placement. "The security lineage gained the standard toolbox" lists Wireshark, but `wireshark` is in `src/data/branches/networks.ts` (under tcp-ip), not in security. Say the security and network lineages, or move Wireshark out of that sentence.
3. Overstated count. "Most of them fill gaps in two places: the frontier lineage ... and security." Of the 32 nodes, 10 are in frontier and 5 in security, which is 15, under half. Use "Many" or "Almost half".

The fix is to edit only those three sentences; nothing else needs to change.
