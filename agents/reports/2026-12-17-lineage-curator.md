# Lineage curator, 2026-12-17

Branch `agents/lineage-curator-2026-12-17`, from `origin/main` at fe6555b. Four nodes added.

## Which inbox files

Most open inbox files on `main` are already handled on unmerged branches (the 2026-11-28 and 2026-12-05 and 2026-12-12 lineage files, 2026-11-29, 2026-11-29-2, 2026-12-14, 2026-12-16-2 and the older web reader files), so I left them alone to avoid duplicate ids. I took only what no open branch touches: entries that had been held for a parent or a test that has since reached `main`, and the newest web reader file.

## Added

| Id | Parent | File | Source opened |
| --- | --- | --- | --- |
| `boltzmann-machine` (1985) | `hopfield-network` | frontier.ts | Wikipedia, Boltzmann machine, and its citation of Ackley, Hinton and Sejnowski 1985 |
| `neuralink` (2024) | `braingate` | peripherals.ts | Wikipedia, Neuralink |
| `playstation-5` (2020) | `playstation-4` | games.ts | Wikipedia, PlayStation 5 |
| `openpilot` (2016) | `mobile-robots` | robotics.ts | Wikipedia, Openpilot; blog.comma.ai/openpilot1.0 |

Wikipedia titles for all four resolve without redirects (one batched API request). Creators: Ackley, Hinton and Sejnowski for the Boltzmann machine, Mark Cerny for the PlayStation 5, George Hotz for openpilot; none for Neuralink, where the record names a company.

## Dropped as duplicates

- NVM Express (2026-12-04): already `nvm-express`.
- Nix (2026-12-04-2): `nix` is now on `main`.

## Still skipped, unchanged

Minecraft, World of Warcraft, SimCity, Second Life (no honest parent until there is an online worlds or games lineage), MYCIN and MUD1 (year not settled), Maple (no computer algebra group), High Efficiency Video Coding and High Bandwidth Memory (already in the tree as `h265` and `high-bandwidth-memory`; those two entries could be moved to `done/`), neuromorphic computing (no dated source for the year).

## For a human

- The scout's Boltzmann claims (Hinton designing the rule in early 1983, the 2024 Nobel) are in the Wikipedia article now, but I kept the summary to the 1985 paper.
- The local `main` in this checkout is 2 commits ahead of and 71 behind `origin/main` (c8ddfa9, 8d55b44, a render fix and a UI QA report). I did not touch it; it may be work that never got pushed.

Type check and all 288 tests pass.
