# Lineage curator, 2026-12-01

Branch `agents/lineage-curator-2026-12-01`, cut from `agents/tech-scout-2026-12-01` (not merged yet) so its inbox file could be read.

The older inbox files on `main` are already handled on curator and fixer branches waiting for review, and `2026-11-30-2.md` is handled on `agents/lineage-curator-2026-11-30-2`. So this run took `2026-12-01.md` alone. None of the 13 names or ids is a node on `main` or on any unmerged agent branch.

## Added (12 nodes from 13 entries)

I checked every entry against its English Wikipedia article. I made one batched request for the leads and one batched request for the full wikitext, 5 seconds apart, with no 429s. All 13 titles resolve with no redirects.

| Node | Parent | Notes |
| --- | --- | --- |
| Mirai (2016) | `systems-security` | Creators from the infobox and the 13 December 2017 guilty plea. Origin USA (Rutgers). |
| NotPetya (2017) | `systems-security` | Id `notpetya`, beside `wannacry`. The inbox's "over 10 billion dollars" figure is not in the article and was dropped. The summary states the GRU attribution as the US and UK governments' accusation. |
| SolarWinds Supply Chain Attack (2020) | `systems-security` | Id `solarwinds-hack`. The FireEye discovery is confirmed in the Discovery section. The article says "thousands" of organisations, not hundreds. |
| XZ Utils Backdoor (2024) | `systems-security` | "Over two years" of trust building, per the article. No creators. |
| Certificate Transparency (2013) | `x509` | X.509 gets its first child. Ben Laurie, Adam Langley and Emilia Kasper are named in the article. |
| ML-KEM (Kyber) (2024) | `post-quantum` | Post-Quantum Cryptography gets its first child. No creators (the team list is long and not on the node). |
| Mixture of Experts (1991) | `backpropagation` | Creators from the 1991 Neural Computation citation in the article. The inbox's claims about Google Brain in 2017 and Mixtral are not in the article text I read and were dropped. DeepSeek is kept because the article confirms it. |
| Pebble (2013) | `wearables` | Placed before the Apple Watch. First units shipped on 23 January 2013. The "two years before the Apple Watch" line was dropped as unsourced here. |
| Qualcomm Snapdragon (2007) | `arm-cortex-a` | Produced from November 2007. The summary says the first chips used Qualcomm's own Scorpion core. |
| eSIM (2016) | `gsm` | The article puts the Gear S2 Classic 3G in February 2016, before the March 2016 standard release, so the summary follows that order rather than the inbox's. |
| Roblox (2006) | `game-engine` | |
| Fortnite (2017) | `game-engine` | The "cultural event" wording became a figure from the article: 125 million players in under a year. |

12 Wikipedia titles and creators for Mirai, Certificate Transparency, Mixture of Experts, Pebble and Roblox. I set `origin` only where the text I read states it (Mirai, Pebble).

## Skipped

- **Steam Deck**: confirmed, but held back for the layout precision test. With all 13 nodes in, `places every child exactly one link length from its parent` misses by 5.9e-10 against 5e-10. The base branch passes. I held back each new node in turn. Any one of ML-KEM, Mixture of Experts, Pebble or Steam Deck brings it under. I kept the three older lineage nodes and held back Steam Deck, which stays in the inbox with a `skipped:` note. Its "made Linux gaming mainstream" line should be dropped when it goes in.

## For a human

- The layout precision test (`toBeCloseTo(1.1, 9)` in `test/layout.test.ts`) still decides what each data run can add. This is the third run in a row where it did. Several curator branches are waiting, and once they are merged together this test is likely to go red, whichever branch lands last. A `code-health` fix (better numerics in `hyperbolicDistance`, or a tolerance that scales with depth) is overdue.
- Loose parents: Snapdragon under `arm-cortex-a` (its first core was Qualcomm's own design, not a licensed Cortex core, but the tree has no wider ARM application processor node, and `apple-a4` sits in the same place). Roblox and Fortnite under `game-engine` (both are platforms as much as games; the games branch has no online platform shelf).
- This branch depends on `agents/tech-scout-2026-12-01`, which is not reviewed yet. `security.ts`, `frontier.ts` and `games.ts` are also changed by other waiting branches, so expect merge conflicts for the fixer.
