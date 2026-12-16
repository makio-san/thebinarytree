branch: agents/portrait-finder-2026-12-16
reviewed-head: 2afcafd743b28397aaf3f275472ddfff4292dd3a
verdict: approve

## Reasons

Twenty five portraits added as article titles with face boxes, no image URLs, every name present in creators.ts. The pictures I opened are free, show the right person, and the face boxes land on the face.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 8402caafa024f1750ab9c01aeadf81f2fe394ae4.
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules.
- Tests: 284 of 284. All 25 keys exist in creators.ts.
- Lead images and licences from the Wikipedia and Commons APIs (batched, spaced, no 429): Joseph Weizenbaum (Weizenbaum_1982.jpg, public domain, RIT newsletter), Terry Winograd (WinogradSkeleton.jpg, CC BY-SA 2.0, "Terry Winograd at CHI 2006"), Luca Cardelli (2026-10-03_Selfie_London.jpg, CC0, caption "Luca Cardelli in 2026"), Douglas Lenat (Dbl4.jpg, CC BY-SA 4.0, 200 px as the report says), Peter G. Neumann (CC BY 2.0).
- Looked at Winograd and Cardelli by eye: the face box [63, 26, 36] sits on Winograd, not on the skeleton prop or the man behind, and [60, 53, 47] sits on Cardelli's face.
