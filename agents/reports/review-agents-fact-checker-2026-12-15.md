branch: agents/fact-checker-2026-12-15
reviewed-head: 9eb642e6437c7be978aca272b8d35485cb04b4bd
verdict: approve

## Scope

Audit of the robotics branch: two summary fixes in `src/data/branches/robotics.ts`, one creator change in `creators.ts`, the report and one audit log line.

## Checks

All commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Checked in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) passes. `git merge-tree --write-tree origin/main` merges cleanly against origin/main 7dd5cae48c8ccbcb404242c6e88d96c1be35933c. Tests: 271 of 271.

## Facts re-verified (Wikipedia, opened today)

- ASIMO: Honda ended development in July 2018 and the robot made its last appearance and was retired in March 2022. Matches the new summary.
- Mars Exploration Rover: planned missions of 90 sols; Spirit active until 22 March 2010, Opportunity until 10 June 2018. Matches.
- Amazon Robotics: Mick Mountz, Raffaello D'Andrea and Peter Wurman founded it as Distrobot in 2003 (renamed Kiva Systems in 2005). The three-person credit matches.

## For a human

The report's doubt list (IRB 6 "first", PUMA 1978, delta robot 1985, Roomba and da Vinci credits, ROS credits, Shakey and A* wording) is worth a follow-up fact-checker run; none of it was changed here.
