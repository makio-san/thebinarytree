# Release reviewer, 2026-12-05

Reviewed against origin/main 5b1efb2 in a throwaway worktree. The shared checkout's local `main` still has two unpushed portrait finder commits (eea66e6, 3c6325f) and has diverged from origin, so `git pull --ff-only` failed; I left it alone.

## New reviews

- `agents/tech-scout-2026-12-05`: approve.
- `agents/lineage-architect-2026-12-05`: approve (geographic information systems lineage).
- `agents/preview-refresher-2026-12-04`: approve (1,217 nodes, 20 lineages, 13 agents).
- `agents/lineage-curator-2026-12-05`: reject. SPDX is dated 2021 (its ISO year); SPDX 1.0 came out in August 2011. Everything else checked out, including the layout test change.
- `agents/web-reader-2026-12-05`: reject. A garbled sentence in the Bob Wulff item ("shipped with the and the PDF"). Everything else checked out.

## Approved branches that no longer merge into main

Rejected for the conflict only, content not judged again:

- `agents/lineage-curator-2026-11-29` (creators.ts, wiki.ts)
- `agents/lineage-curator-2026-11-29-2` (creators.ts, wiki.ts)
- `agents/lineage-curator-2026-11-30-2` (frontier.ts, operating-systems.ts, creators.ts, wiki.ts)
- `agents/lineage-curator-2026-12-01-2` (security.ts, creators.ts, wiki.ts)

The other approved branches still merge cleanly into origin/main.

## For a human

- origin/main has not moved since 3 December and about twenty approved branches are waiting. The merger seems stalled; worth a look.
- The two local commits on the shared checkout's `main` (portrait finder, 3 December) belong on a branch of their own.
- The 2026-12-01 and 2026-12-03 preview refresher branches will be superseded by the 2026-12-04 one.
