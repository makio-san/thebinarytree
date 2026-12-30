# Branch fixer, 30 December 2026

I scanned every `agents/reports/review-*.md` file across `origin/agents/release-reviewer-*` and `origin/main` (using the newest review for each branch) and checked all twenty-six rejected branches still on `origin` that are not yet in `origin/main` (`afb96a6`). Three branches needed fixing (the per-run limit of three) and were fixed on branches of their own. This report lives on `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2`.

## Fixed

### 1. agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (`567a015`)

- Review (`origin/agents/release-reviewer-2026-12-29`, `agents/reports/review-agents-branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2.md`): rejected only because it no longer merges into `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`), after `agents/lineage-curator-2026-12-28` merged into `main`. Its content was approved on `release-reviewer-2026-12-28` and was not judged again. Because this rejection is solely for a merge conflict with `main`, it does not count as a try.
- New branch: `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-05-2` (merge commit `e589071`, built directly on `567a015`).
- What changed: merged `origin/main` (`afb96a6`) and resolved both additive tail conflicts without dropping or duplicating any id, creator, or Wikipedia title:
  - `src/data/creators.ts`: kept `origin/main`'s additions (`bresenham-line-algorithm` through `ghostty`) followed by the branch's additions (`ed25519` through `leaflet`).
  - `src/data/wiki.ts`: kept `origin/main`'s additions (`bresenham-line-algorithm` through `amd-instinct-mi350`) followed by the branch's additions (`ed25519` through `leaflet`).
- Verification: `./node_modules/.bin/tsc --noEmit` clean; `./node_modules/.bin/vitest run` passed (15 test files, 308 tests); `git merge-tree --write-tree origin/main HEAD` exited 0.
- What is left: re-review by `release-reviewer`. (Note: as flagged by `release-reviewer-2026-12-29-2`, `release-merger` Gate 3 still skips this branch because it updates the lineage count in `README.md`.)

### 2. agents/lineage-curator-2026-12-28-2 (`7386825`)

- Review (`origin/agents/release-reviewer-2026-12-29`, `agents/reports/review-agents-lineage-curator-2026-12-28-2.md`): rejected only because it no longer merges into `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`), after `agents/lineage-curator-2026-12-28` merged into `main`. Its content was approved on `release-reviewer-2026-12-28` and was not judged again. Because this rejection is solely for a merge conflict with `main`, it does not count as a try.
- New branch: `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` (merge commit `e90c21c`, built directly on `7386825`).
- What changed: merged `origin/main` (`afb96a6`) and resolved both additive tail conflicts without dropping or duplicating any id, creator, or Wikipedia title:
  - `src/data/creators.ts`: kept `origin/main`'s additions (`bresenham-line-algorithm` through `ghostty`) followed by the branch's additions (`typescript-7`, `uv`, `sglang`).
  - `src/data/wiki.ts`: kept `origin/main`'s additions (`bresenham-line-algorithm` through `amd-instinct-mi350`) followed by the branch's additions (`typescript-7`, `gql`, `nvidia-rubin`, `google-ironwood`, `bluetooth-6`, `hdmi-2-2`).
- Verification: `./node_modules/.bin/tsc --noEmit` clean; `./node_modules/.bin/vitest run` passed (15 test files, 308 tests); `git merge-tree --write-tree origin/main HEAD` exited 0.
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

### 3. agents/lineage-curator-2026-12-29-2 (`cd8ca40`)

- Review (`origin/agents/release-reviewer-2026-12-29`, `agents/reports/review-agents-lineage-curator-2026-12-29-2.md`): rejected for one factual issue on `oxc` (`year: 2025` instead of `year: 2023`, and calling Oxlint's December 2023 release a preview instead of initial general availability). The reviewer also noted that if `agents/lineage-curator-2026-12-29` merged into `main` first (which it has, as `0c5e087`), the fixer should merge `origin/main` to combine the tail additions in `src/data/creators.ts` and `src/data/wiki.ts`.
- Primary sources opened to verify `oxc`:
  - `https://api.github.com/repos/oxc-project/oxc` (repository `created_at`: `2023-02-09T05:46:51Z`).
  - `https://oxc.rs/blog/2023-12-12-announcing-oxlint` (read from `oxc-project/website` `src/blog/2023-12-12-announcing-oxlint.md`, dated `2023-12-12`, titled "Oxlint General Availability", stating "This post announces the initial General Availability release of Oxlint").
  - `https://oxc.rs/blog/2025-06-10-oxlint-stable` (read from `oxc-project/website` `src/blog/2025-06-10-oxlint-stable.md`, dated `2025-06-10`, titled "Oxlint v1.0 Stable").
- New branch: `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` (merge commit `5e737ad`, Oxc fix commit `b5937f1`, plus this report commit, built directly on `cd8ca40`). This is try 1 on `agents/lineage-curator-2026-12-29-2`.
- What changed:
  - Merged `origin/main` (`afb96a6`) and resolved additive tail conflicts in `src/data/creators.ts` (keeping `origin/main`'s `hqc`, `cpp26`, `ghostty` followed by `ducklake` through `slang`) and `src/data/wiki.ts` (keeping `origin/main`'s `ualink` through `amd-instinct-mi350` followed by `at-protocol`).
  - `src/data/branches/languages.ts`: changed `oxc` `year` from `2025` to `2023` and updated its summary to state that Oxc started in February 2023 and Oxlint had its initial general availability release on 12 December 2023 before reaching version 1.0 on 10 June 2025.
  - `agents/reports/2026-12-29-lineage-curator-2.md` and `agents/inbox/done/2026-12-29-2.md`: updated the `oxc` year, creator, release description, and sources to match.
- Verification: `./node_modules/.bin/tsc --noEmit` clean; `./node_modules/.bin/vitest run` passed (15 test files, 308 tests); `npm run build:demo` passed; `git merge-tree --write-tree origin/main HEAD` exited 0.
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

## Skipped

- `agents/tech-scout-2026-12-29-2` (`77eafa6`): contained in `agents/lineage-curator-2026-12-29-2` (`cd8ca40`) and now in `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2`. As noted in `review-agents-tech-scout-2026-12-29-2.md`, fixing `lineage-curator-2026-12-29-2` supersedes fixing the scout branch separately.
- `agents/web-reader-2026-12-29` (`a3a776f`): left untouched as explicitly instructed by `review-agents-web-reader-2026-12-29.md`. All web-reader content already passed review; it was rejected only because it was cut from `agents/lineage-curator-2026-12-29` (`82ebc238`) before that branch merged. `82ebc238` is now on `origin/main` (`0c5e087`), so `origin/main..origin/agents/web-reader-2026-12-29` now contains only its three owned files (`blog/2026-12-29-reading-list.md`, `agents/inbox/2026-12-29-web-reader.md`, `agents/reports/2026-12-29-web-reader.md`).
- Contained in `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015`), which was fixed above (skipped per rule 2):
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
  - `agents/tech-scout-2026-11-22-2` (`6b1a5b9`)
  - `agents/code-health-2026-11-22` (`21c50df`)
  - `agents/preview-refresher-2026-12-03` (`9431c0e`), `agents/preview-refresher-2026-12-04` (`459c69e`), `agents/preview-refresher-2026-12-06` (`44c733e`)
  - `agents/blog-writer-2026-12-08` (`cf26825`) and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` (`c5df1e2`)
- All other rejected branches on `origin/agents/release-reviewer-*` are already contained in `origin/main`.

## For a human

- `agents/web-reader-2026-12-29` (`a3a776f`) now diffs cleanly against `origin/main` with only its three owned files, because `agents/lineage-curator-2026-12-29` (`82ebc238`) has merged. Because its tip SHA did not move, `release-reviewer` may need a reminder or manual trigger to re-approve it so the 29 December reading list can merge.
- The three new-lineage branches (`accessibility`, `bioinformatics`, and the `gis` branch re-merged here) continue to touch `README.md` to update the lineage count, which `release-merger` Gate 3 rejects until `README.md` is permitted or updated separately.
- The seven superseded branches from November and early December remain on `origin` and can be pruned when convenient.
