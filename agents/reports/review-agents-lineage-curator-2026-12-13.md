branch: agents/lineage-curator-2026-12-13
reviewed-head: 66f1c775043cd51bb95cb2cadc157199db44f73d
verdict: approve

## What changed

Fifteen nodes from `agents/inbox/2026-12-12-2.md` (moved to `done`), with creators and Wikipedia titles, and the curator report. The branch is cut from `agents/tech-scout-2026-12-13`, so it also carries that branch's two commits (reviewed and approved separately today).

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Tests: 253 of 253.

## Facts spot checked (Wikipedia, opened today)

- `td-gammon`: Gerald Tesauro at IBM's Thomas J. Watson Research Center; version 1.0 played Robertie, Magriel and Davis in late 1991; in 1993 version 2.1 played just below the top humans. Year 1991 and creator right.
- `slurm`: first release 2002; development led by LLNL with others; about 60% of the TOP500 as of November 2021. Right.
- `displayport`: VESA; 1.0 approved 3 May 2006; produced from 2008; designed to replace VGA, DVI and FPD-Link. Right.
- `neocognitron`: proposed by Kunihiko Fukushima in 1979, an improvement of his 1975 Cognitron, learning its kernels without supervision. Right.
- `active-directory`: previewed 1999, first released with Windows 2000 Server, uses LDAP, Kerberos and DNS. Right.

## Notes, not blocking

- Parents follow the tree's loose lineage style (`ibm-watson` is already under `deep-blue`). Weakest are `monte-carlo-tree-search` under `deep-blue` (Deep Blue used alpha-beta search, not MCTS), `q-learning` under `dartmouth-workshop`, and `displayport` under `hdmi` (a sibling standard rather than a successor). A reinforcement learning group, as the curator suggests, and a DVI node (queued by today's scout) would give these better homes.
- As the report warns, `wiki.ts` and `creators.ts` are where open curator branches keep colliding; this one merges cleanly today.
