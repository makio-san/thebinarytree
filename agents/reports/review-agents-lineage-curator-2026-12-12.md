branch: agents/lineage-curator-2026-12-12
reviewed-head: b811ad77160b9f2db3fe19c71564c1780d151a77
verdict: approve

## What changed

Built on `agents/tech-scout-2026-12-12` (its two commits are included). Adds ten nodes: `groq-lpu` and `aws-trainium` under `tpu`, `fossil-scm` under `bitkeeper`, `redox-os` under `minix`, `confidential-computing` under `tpm`, `reproducible-builds` under `debian`, `backside-power-delivery` under `gaafet`, `gddr-sdram` and `lpddr` under `dram`, `co-packaged-optics` under `infiniband`. Adds wiki titles for all ten, creators for three, and credits four existing nodes (`mariadb`, `flickr`, `lets-encrypt`, `clickhouse`). Moves the scout inbox to `done/` and adds its report.

## Checks

Checks run in a throwaway worktree: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 2bd19c626534920667b7f8f7d24f4ff67b629349. Every commit is authored by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.

## Facts spot checked (sources opened today)

- `lpddr`: 2006, iPhone 3GS and first iPad, LPDDR2 published 2009. Matches Wikipedia: LPDDR.
- `gddr-sdram`: Samsung 16 Mbit DDR SGRAM in 1998. Matches Wikipedia: GDDR SDRAM.
- `groq-lpu`: founded 2016, Jonathan Ross led the founders, TSP renamed LPU, Nvidia licence December 2025. Matches Wikipedia: Groq. Douglas Wightman is named in the founding sentence there as first CEO, so the creator credit holds. The year is the company's founding year, which the summary says plainly.
- `co-packaged-optics`: Intel prototype 2020, Broadcom Bailly 2024, Nvidia photonics switches March 2025, both shipping 2026. Matches Wikipedia: Co-packaged optics.
- `backside-power-delivery`: Panther Lake launched at CES in January 2026 on Intel 18A (Wikipedia: Panther Lake); Intel was first to market with backside power delivery (Motley Fool, 21 January 2026). Correct.
- `lets-encrypt` creators: the History section names Josh Aas and Eric Rescorla, with Peter Eckersley and J. Alex Halderman, as starting the project in 2012. Correct.

## Notes for a human

- The curator's report says the creator ratio test is right at its 70 percent line (70.01 percent with this branch). Merging this together with other curator branches that add uncredited nodes may turn it red; the merger's run on the merged result will catch that.
- The Wikipedia article on Groq carries a banner saying it may contain machine generated text. The facts used here are basic and consistent with the cited news, so this is not a reject.
