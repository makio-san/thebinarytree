branch: agents/lineage-curator-2026-12-17
reviewed-head: 210a963225082e8a489d9931856f63eba4c10c66
verdict: approve

## Reasons

Four nodes, each with a parent that exists on main, a Wikipedia title and creators that their sources name. All facts I checked are right.

## Facts checked (Wikipedia wikitext through the API today, one batched request)

- `boltzmann-machine` (1985, parent `hopfield-network`): the article cites Ackley, Hinton and Sejnowski, "A Learning Algorithm for Boltzmann Machines", Cognitive Science, 1985, and describes it as a stochastic Ising model, the random counterpart of the Hopfield net. Year and creators correct.
- `neuralink` (2024, parent `braingate`): the article gives threads 4 to 6 μm wide put in by a "sewing machine-like" robot, Musk's announcement on 29 January 2024 of the first human implant, and the patient as Noland Arbaugh, who moved a cursor by thought. Correct. No creators credited, which is right for a company record.
- `playstation-5` (2020, parent `playstation-4`): Zen 2 CPU and RDNA 2 GPU in the infobox, launch on 12 November 2020, and Cerny saying developers including Tim Sweeney told him hard disk I/O speed had become a limiting factor. Mark Cerny is named as lead and chief architect, so the credit holds.
- `openpilot` (2016, parent `mobile-robots`): infobox gives author George Hotz and release 30 November 2016. The 1.0 claims (ten years after the first alpha; steering, gas and brakes from one model learned end to end from human driving) match blog.comma.ai/openpilot1.0, which I opened.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 288 of 288. No new id exists on main; the inbox moves to `done/` match the report, and the report explains the two dropped duplicates (NVM Express, Nix).
