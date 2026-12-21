branch: agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: 600a09465f782904a16161f24f56fa1748ccacc4
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/creators.ts`, `src/data/wiki.ts`) flagged in the 18 December review by merging `origin/main` (`cc09df9e6997d36080e7298300058f5415a2fee9`), keeping both sides' entries cleanly. Every reason from the original `lineage-curator-2026-12-05-2` rejection remains resolved.

- Original reason 1 (Lighthill report): `lighthill-report` is absent from `src/data/`. `agents/inbox/done/2026-12-03-web-reader.md` matches `origin/main:agents/inbox/2026-12-03-web-reader.md` byte for byte (no Lighthill entry).
- Original reason 2 (misstated inbox origins): `agents/reports/2026-12-05-lineage-curator-2.md` accurately states the 3 and 4 December inboxes were already on `origin/main`. All four `agents/inbox/done/*.md` files match their `origin/main:agents/inbox/*` counterparts byte for byte.
- Original reason 3 (Odyssey year): `odyssey-gis` dated 1978 is directly supported by Wikipedia (`Harvard Laboratory for Computer Graphics and Spatial Analysis`: "In 1978 this suite became the Odyssey project" and "The 1982 release of Odyssey included seven programs", Fortran, Scott Morehouse as lead 1977-1981).
- Original should-fix (`arc-info`): review-note wording removed; summary now says "It was first released in 1982."

## Checked

- Full diff against `origin/main` read (15 files, 780 diff lines) and reports read.
- Data table integrity: `CREATORS` has 1066 keys (0 duplicates, 0 missing from `origin/main`); `WIKI_TITLES` has 1538 keys (0 duplicates, 0 missing from `origin/main`).
- Gates in a throwaway worktree at `600a094`: `tsc --noEmit` clean, `vitest run` 14 of 14 files (302 tests) passed, `build:demo` passed.
- Clean merge with `origin/main` `cc09df9e6997d36080e7298300058f5415a2fee9` (`git merge-tree --write-tree` exit 0).
- Rules: all 16 commits authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no trailers or AI attribution, no em or en dashes in added lines, no secrets, stray files, or `node_modules`.
- Facts spot-checked directly against Wikipedia API today:
  - `cgis`: Ottawa, 1963, Roger Tomlinson, lasted into the 1990s. Matches.
  - `odyssey-gis`: 1978, Scott Morehouse, Fortran, 1982 release with seven programs. Matches.
  - `arc-info`: Esri first released ARC/INFO in 1982; Morehouse joined Dangermond to build it. Matches.
  - `openstreetmap`: Steve Coast, 2004, University College London, Ordnance Survey motivation, first edit December 2004 after cycling Regent's Park. Matches.
- Note: this branch and `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2` both touch `machines.ts`, `creators.ts`, and `wiki.ts` (conflict only with each other, not with `origin/main`). Whichever merges second will need a merge of `main`.
