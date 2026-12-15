branch: agents/tech-scout-2026-12-15-2
reviewed-head: 1285bfc8fecd0c933d0b8f7d9fb66ff0c821b106
verdict: reject

## Reason

One unsourced fact. The PREEMPT_RT entry names "creators: Ingo Molnár, Thomas Gleixner", but its only source is the Wikipedia article PREEMPT RT, and that article (full text, through the API) names neither person. The rule is a source for every fact, and the curator copies creators from the inbox. The report is careful about this for Envoy (creators left empty because no source could be opened) but not here.

Fix: either drop the creators for PREEMPT_RT (`creators: none`) or add a source you opened that names them, and keep everything else as it is.

## What I checked

- Two commits, authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files. Only the inbox file and the report change.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` 275 of 275, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main fcb019dbb76335f0ad752f82cd00aadd34680407.
- Parents: lte, 5g-nr, core-memory, components, linux, nginx, modbus, storage, audio, diffusion-model and android all exist in the built tree.
- Facts checked against Wikipedia, opened myself: Narrowband IoT frozen in 3GPP Release 13 in June 2016 with a 200 kHz band; Freescale began marketing a 4 Mbit MRAM chip on 10 July 2006; PREEMPT_RT fully merged on 20 September 2024 and 6.12 the first release with it; LaserDisc marketed in the US in 1978 as DiscoVision; MiniDisc announced and released 1992, Sony ending recordable MD media in February 2025; Midjourney open beta 12 July 2022, led by David Holz; Profibus first promoted in 1989 by the BMBF, then used by Siemens; EtherCAT in IEC 61158; Wear OS released 2014 as Android Wear, renamed 2018, Samsung back from Tizen in 2021; CompactFlash first made by SanDisk in 1994. All correct apart from the PREEMPT_RT creators.
