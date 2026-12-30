# Branch fixer, 29 December 2026

I scanned every `agents/reports/review-*.md` file across `origin/agents/release-reviewer-*` (using the newest review for each branch) and checked all twenty-two rejected branches still on `origin` that are not yet in `origin/main` (`d0540d2`). One branch needed fixing and was fixed on `agents/branch-fixer-2026-12-29-tech-scout-2026-12-28-2`. This report lives on that branch.

## Fixed

### agents/tech-scout-2026-12-28-2 (`d489975`)

- Review (`origin/agents/release-reviewer-2026-12-28`, `agents/reports/review-agents-tech-scout-2026-12-28-2.md`): rejected for two factual errors on the `Oxc` candidate:
  1. Credited `Boshen Zhang` instead of `Boshen Chen` in `agents/inbox/2026-12-28-2.md` and `agents/reports/2026-12-28-2-tech-scout.md`.
  2. Listed `year: 2024` instead of `year: 2023`, omitting Oxc's February 2023 creation and December 2023 Oxlint general availability release.
- Sources opened to verify both points:
  - `https://voidzero.dev/team` (lists **Boshen Chen**, linked to `https://github.com/boshen` and `https://x.com/boshen_c`).
  - `https://oxc.rs/team` and `https://api.github.com/users/Boshen` (confirms GitHub user `Boshen`, handle `@boshen_c`, VoidZero team).
  - `https://api.github.com/repos/oxc-project/oxc` (repository `created_at`: `2023-02-09T05:46:51Z`).
  - `https://oxc.rs/blog/2023-12-12-announcing-oxlint` ("Oxlint General Availability", published 12 December 2023).
- New branch: `agents/branch-fixer-2026-12-29-tech-scout-2026-12-28-2` (fix commit `2397641`, plus this report commit).
- Changes:
  - `agents/inbox/2026-12-28-2.md`: changed `Oxc` `year` from `2024` to `2023`, replaced `Boshen Zhang` with `Boshen Chen` in `creators` and `summary`, noted the February 2023 creation and December 2023 Oxlint GA release alongside the 2024 parser, transformer, and resolver releases, and added the verified primary source URLs.
  - `agents/reports/2026-12-28-2-tech-scout.md`: updated the `Oxc` line from `(2024, esbuild)` and `Boshen Zhang` to `(2023, esbuild)` and `Boshen Chen`.
- Verification: `./node_modules/.bin/tsc --noEmit` is clean; `./node_modules/.bin/vitest run` passed (15 test files, 308 tests); `git merge-tree --write-tree origin/main HEAD` exits 0 against `origin/main` (`d0540d2`).
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

## Skipped

- Contained in `origin/agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015`), whose latest review (`release-reviewer-2026-12-28`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-05-2` (`aa2b710`)
  - `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`fc3257f`)
  - `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`e06d291`)
  - `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`958d391`)
  - `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`7c5a152`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`3eed951`)
  - `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a094`)
- Contained in `origin/agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8`), whose latest review (`release-reviewer-2026-12-27-2`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-11-29` (`7896325`)
  - `agents/lineage-curator-2026-11-29-2` (`af1b57c`)
  - `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2` (`68e2adb`)
  - `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`95617c3`)
- Contained in `origin/agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259`), whose latest review (`release-reviewer-2026-12-17-2`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-12-2` (`79e96b6`)
  - `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`10a0379`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`4f12a94`)
- Older superseded or dropped branches left untouched, as recorded in earlier reports and reviews:
  - `agents/tech-scout-2026-11-22-2` (`6b1a5b9`): mixed-scope branch carrying `code-health` commits; its own commits were already handled separately.
  - `agents/code-health-2026-11-22` (`21c50df`): superseded by `agents/code-health-2026-11-22-2`, already on `main`.
  - `agents/preview-refresher-2026-12-03` (`9431c0e`), `agents/preview-refresher-2026-12-04` (`459c69e`), `agents/preview-refresher-2026-12-06` (`44c733e`): superseded by newer link previews already on `main`.
  - `agents/blog-writer-2026-12-08` (`cf26825`) and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` (`c5df1e2`): superseded by `agents/blog-writer-2026-12-09` (already on `main`); the review explicitly says not to take them again.
- All other rejected branches on `origin/agents/release-reviewer-*` are already contained in `origin/main`.

## For a human

- The seven superseded branches from November and early December remain on `origin` and can be pruned when convenient.
- As noted in `agents/reports/2026-12-28-2-release-reviewer.md`, when `lineage-curator` later curates `RP2350` from `agents/inbox/2026-12-28-2.md`, it may clarify that Raspberry Pi's ASIC team designed the microcontroller as a whole while Luke Wren designed its open-source Hazard3 RISC-V cores.
