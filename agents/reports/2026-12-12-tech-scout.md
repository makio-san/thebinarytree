# Tech scout report, 2026-12-12

Branch: `agents/tech-scout-2026-12-12`. Inbox: `agents/inbox/2026-12-12.md`, with 10 candidates.

## What I did

- Synced `main`, then checked about 350 names against the dataset (`src/data`, including `wiki.ts` titles) and against every inbox file on `main` and on open agent branches (`tech-scout-2026-12-11-2` and `tech-scout-2026-11-22-2` are still unmerged).
- Searched for November and December 2026 releases. Nothing new has both shipped and lasted. Cerebras Tungsten (a language for one vendor's chip), Architect Labs Frostbite (no silicon), the ACE v2 and AVX10.3 specs (no hardware yet) and the Intel Core Ultra Series 4 teaser (no launch date) were all left out.
- Queued older gaps with sources. Wikipedia was read in single requests spaced 4 to 5 seconds apart, and there were no 429 errors.

## Queued

Groq LPU, AWS Trainium, Fossil, Redox, Confidential computing, Reproducible builds, Backside power delivery, GDDR SDRAM, LPDDR, Co-packaged optics.

## Skipped

- Majorana 1 (Microsoft, February 2025): its topological qubit claims are disputed, and there is a follow-up Majorana 2 in 2026. Revisit once independent results confirm it.
- Microsoft Pluton and Secure Boot: the Pluton article now redirects to Azure Sphere, and `uefi` and `tpm` already cover most of Secure Boot.
- Wi-Fi 8, 6G, PCIe 7, Carbon and Hylo: none has shipped.
- Sapling, Pijul, Ghostty and Helix: they have no Wikipedia articles and little adoption yet.

## For a human

- Groq's year is its founding year (2016), because the source gives no first chip ship date.
- For backside power delivery, it is unsettled whether Panther Lake first shipped in late 2025 or January 2026.
- Parent choices that could go either way: Fossil (`git`), Redox (`minix` or `sel4`) and co-packaged optics (`infiniband` or `ethernet`).
- Name checks are getting thin. Most well known names are now in the tree, so future runs may find fewer than five solid candidates.
