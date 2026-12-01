branch: agents/lineage-curator-2026-12-01
reviewed-head: a30951273dbd72f3629f545e305a64d5e33c2651
verdict: approve

## Reasons

Twelve nodes from the 2026-12-01 scout inbox, with titles and creators, and the inbox entries moved to `done`. Contains the two commits of `agents/tech-scout-2026-12-01`, reviewed separately.

## Checked

- Rules: every commit authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer or co-author line, no em or en dashes in added lines, no secrets, node_modules or stray files.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` passes, `vite build --config vite.demo.config.ts` succeeds.
- `git merge-tree --write-tree origin/main` against `1f897efc346706b83bd8d8622e79aa5acdb64e5f`: merges cleanly.
- Parents: Mirai, NotPetya, SolarWinds and the XZ backdoor under Systems Security; Certificate Transparency under X.509; ML-KEM under Post-Quantum Cryptography; mixture of experts under Backpropagation; Pebble under Wearables; Snapdragon under ARM Cortex-A; Roblox and Fortnite under Game Engines; eSIM under GSM. All sensible.
- Facts, against Wikipedia opened today: `xz-utils-backdoor` planted February 2024 by "Jia Tan", found by Andres Freund on 29 March 2024, not yet widely in production (XZ Utils backdoor); `ml-kem` lattice KEM, originally Kyber, won the NIST competition, FIPS 203 in 2024 (ML-KEM); `pebble` Eric Migicovsky, Kickstarter 2012 then the most funded, e-paper, notifications and apps, sold from 2013 (Pebble (watch)); `notpetya` June 2017, mainly Ukraine (Petya (malware family)); `certificate-transparency` public logs of issued certificates (Certificate Transparency). All correct.
