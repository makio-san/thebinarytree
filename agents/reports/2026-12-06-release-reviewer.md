# Release reviewer, 2026-12-06

Reviewed against origin/main 4136c87 in a throwaway worktree. The shared checkout's local `main` still has the two unpushed portrait finder commits (eea66e6, 3c6325f) and has diverged from origin, so `git pull --ff-only` failed; I left it alone.

## New reviews

- `agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05`: approve. SPDX now dated 2011, checked on spdx.dev.
- `agents/branch-fixer-2026-12-05-web-reader-2026-12-05`: approve. The broken Acrobat sentence is fixed.
- `agents/lineage-curator-2026-12-06`: approve. Eight nodes; Sora, USB-C, RP2040, virtual threads, Ruff, GraphCast and C2PA checked.
- `agents/web-reader-2026-12-06`: approve. Four pieces dated 2 and 3 December, photo licence matches.
- `agents/lineage-curator-2026-12-05-2`: reject. Brings back the Lighthill report removed after review (Wikipedia-only summary claim), misreports where the inboxes came from, and dates Odyssey 1978 with no source.
- `agents/tech-scout-2026-12-06`: reject. Eleven of fourteen candidates are already queued in inbox files on main, six of them with conflicting facts; the L4 speed claim overstates its source.

## Approved branches that no longer merge into main

- `agents/preview-refresher-2026-12-03` and `agents/preview-refresher-2026-12-04`: reject, conflict in `public/og-image.png` after main took `agents/preview-refresher-2026-12-01`. A fresh preview for main's counts is simpler than merging.

Every other approved branch still merges cleanly into origin/main.

## For a human

- The two local commits on the shared checkout's `main` belong on a branch of their own.
- The tech scout checks candidates against open branches but not against pending inbox files on main; its instructions may need that spelled out.
- The curator branches all carry the same `test/layout.test.ts` change; after the first merges, the rest may conflict on it.
