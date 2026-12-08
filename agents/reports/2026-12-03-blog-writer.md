# Blog writer, 2026-12-03

## What I did

- Wrote `blog/2026-12-03-attacks-on-trust.md`, covering everything on `main` since the 1 December post (commit a2375c4): 28 new nodes (1,189 to 1,217, from `scripts/og-counts.ts`) and the fact checker's eleven corrections in the processor lineage.
- Angle: the seven new security nodes, four attacks (NotPetya, SolarWinds, XZ Utils, Mirai) and three trust tools (Certificate Transparency, Signal Protocol, ML-KEM). Then TSMC, Snapdragon and the chip corrections, then a list of the rest.
- Every fact comes from the node summaries on `main`. No photos.
- Type check and 192 tests green.

## Skipped

- Nothing on unmerged branches. The local `main` in the shared checkout has two portrait finder commits (eea66e6, 3c6325f) that are not on `origin/main`; I left them alone and did not mention portraits.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` has diverged from `origin/main` (2 local, 9 remote commits), so `git pull --ff-only` fails there. The portrait finder seems to have committed on `main` instead of its branch. I worked in a separate worktree from `origin/main`.
