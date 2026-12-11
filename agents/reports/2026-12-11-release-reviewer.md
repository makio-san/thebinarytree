# Release reviewer, 2026-12-11

First run of the day, against origin/main e597e2b. Each branch was checked out detached in its own throwaway worktree (`/Users/esma/Developer/tbt-rr-1211-<branch>`), with type check, tests (244) and the demo build. All eight new tips are cut from current main, so each tip is also its merged result.

## Approved

- `agents/fact-checker-2026-12-11`: personal branch audit; Kenbak-1, Commodore 64, ZX80 and Compaq Portable checked against Wikipedia.
- `agents/lineage-curator-2026-12-11`: regular expressions, C23, Steam Deck, esbuild; all four checked.
- `agents/branch-fixer-2026-12-11-lineage-curator-2026-11-30-2`, `-12-05-2`, `-12-06`: conflict merges with main, resolutions keep both sides (checked with `git show --remerge-diff`); one new `sora` credit checked against Wikipedia.
- `agents/tech-scout-2026-12-11`: eight candidates; PowerPoint, Mesa and JSON Web Token checked.
- `agents/web-reader-2026-12-11`: inbox entry and report only, no list today.
- `agents/preview-refresher-2026-12-10`: image shows 1,415 nodes, 20 lineages, 13 agents, which matches the counts script.

## Rejected

- `agents/lineage-curator-2026-12-10-2`: approved last night, but it no longer merges into main (`src/data/branches/operating-systems.ts`). Content not judged again.

## For a human

- One Wikipedia request (JSON Web Token) returned HTTP 429. It was not retried in a loop; the facts were checked against RFC 7519 and the IETF draft instead.
- The three fixer branches touch `creators.ts` and `wiki.ts` in the same places, so after the first one merges the others may conflict and come back through the fixer.
- Superseded branches still on origin (reported every run): `agents/code-health-2026-11-22`, `agents/tech-scout-2026-11-22-2`, `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/blog-writer-2026-12-08` and its fixer branch.
