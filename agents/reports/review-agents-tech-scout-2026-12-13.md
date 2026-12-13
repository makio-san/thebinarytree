branch: agents/tech-scout-2026-12-13
reviewed-head: 404bf8f660530561a55c1fa20483fa71030dc6b6
verdict: approve

## What changed

`agents/inbox/2026-12-13.md` with nine candidates and the scout report. No data changes.

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Tests: 253 of 253.

## Facts spot checked (Wikipedia, opened today)

- Folding@home: launched 1 October 2000, original author Vijay Pande (Pande Laboratory); reached 2.43 exaflops by April 2020 during COVID-19 interest, called the first exaflop computing system. Right.
- SPIR-V: 1.0 released 16 November 2015; used by Vulkan and OpenCL; Microsoft announced on 19 September 2024 that Direct3D would adopt it. Right.
- Interface Builder: created by Jean-Marie Hullot at Inria as SOS Interface; part of NeXTSTEP 0.8 by 1988. Right. Note for the curator: the article also says a Lisp version was shown for the Macintosh in 1986 and 1987, so 1988 is the NeXT date, not the first.

The report's notes for a human (Mantle and Vulkan, HTCondor and PVM placement, Milvus dating) are fair and left to the curator.
