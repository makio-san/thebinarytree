# Branch fixer, 1 January 2027

I scanned every `agents/reports/review-*.md` file across `origin/agents/release-reviewer-*` and `origin/main` (using the newest review for each branch) against `origin/main` (`3c73488`). Three rejected branches needed fixing (all three were approved on 31 December and later rejected solely for merge conflicts with `origin/main`). All three were fixed on fresh fixer branches from their rejected tips. This report lives on `agents/branch-fixer-2027-01-01-lineage-curator-2026-12-29-2`.

## Fixed

### 1. agents/branch-fixer-2026-12-31-lineage-curator-2026-12-05-2 (`446949f`)

- Review (`origin/agents/release-reviewer-2026-12-31-2`, `agents/reports/review-agents-branch-fixer-2026-12-31-lineage-curator-2026-12-05-2.md`): rejected only because it no longer merges into `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`), after `agents/lineage-curator-2026-12-31` merged into `main` (`94ba8656`). Its content was approved on `release-reviewer-2026-12-31` and was not judged again. Because this rejection is solely for a merge conflict with `main`, it does not count as a try.
- New branch: `agents/branch-fixer-2027-01-01-lineage-curator-2026-12-05-2` (merge commit `e172d5b`, built directly on `446949f`).
- What changed: merged `origin/main` (`3c73488`), which also includes `agents/lineage-curator-2026-12-31-2` (`c44a166`), and resolved both additive tail conflicts without dropping or duplicating any id, creator, or Wikipedia title:
  - `src/data/creators.ts`: kept `origin/main`'s additions (`glibc` through `cue`) followed by the branch's additions (`ed25519` through `leaflet`).
  - `src/data/wiki.ts`: kept `origin/main`'s additions (`glibc` through `kubeflow`) followed by the branch's additions (`ed25519` through `leaflet`).
- Verification: `./node_modules/.bin/tsc --noEmit` clean; `./node_modules/.bin/vitest run` passed (15 test files, 318 tests); `git merge-tree --write-tree origin/main HEAD` exited 0 (`fdc7e3f9`).
- What is left: re-review by `release-reviewer`. (Note: as previously flagged, `release-merger` Gate 3 still skips this branch because it updates the lineage count in `README.md`.)

### 2. agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2 (`2c235d5`)

- Review (`origin/agents/release-reviewer-2026-12-31-2`, `agents/reports/review-agents-branch-fixer-2026-12-31-lineage-curator-2026-12-28-2.md`): rejected only because it no longer merges into `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`), after `agents/lineage-curator-2026-12-31` merged into `main` (`94ba8656`). Its content was approved on `release-reviewer-2026-12-31` and was not judged again. Because this rejection is solely for a merge conflict with `main`, it does not count as a try.
- New branch: `agents/branch-fixer-2027-01-01-lineage-curator-2026-12-28-2` (merge commit `5fa4084`, built directly on `2c235d5`).
- What changed: merged `origin/main` (`3c73488`), which also includes `agents/lineage-curator-2026-12-31-2` (`c44a166`), and resolved both additive tail conflicts without dropping or duplicating any id, creator, or Wikipedia title:
  - `src/data/creators.ts`: kept `origin/main`'s additions (`glibc` through `cue`) followed by the branch's additions (`typescript-7`, `uv`, `sglang`).
  - `src/data/wiki.ts`: kept `origin/main`'s additions (`glibc` through `kubeflow`) followed by the branch's additions (`typescript-7`, `gql`, `nvidia-rubin`, `google-ironwood`, `bluetooth-6`, `hdmi-2-2`).
- Verification: `./node_modules/.bin/tsc --noEmit` clean; `./node_modules/.bin/vitest run` passed (15 test files, 318 tests); `git merge-tree --write-tree origin/main HEAD` exited 0 (`43743c6a`).
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

### 3. agents/branch-fixer-2026-12-31-lineage-curator-2026-12-29-2 (`a4d3a3f`)

- Review (`origin/agents/release-reviewer-2026-12-31-2`, `agents/reports/review-agents-branch-fixer-2026-12-31-lineage-curator-2026-12-29-2.md`): rejected only because it no longer merges into `origin/main` (`src/data/creators.ts` and `src/data/wiki.ts`), after `agents/lineage-curator-2026-12-31` merged into `main` (`94ba8656`). Its content was approved on `release-reviewer-2026-12-31` and was not judged again. Because this rejection is solely for a merge conflict with `main`, it does not count as a try.
- New branch: `agents/branch-fixer-2027-01-01-lineage-curator-2026-12-29-2` (merge commit `1367633`, plus this report commit, built directly on `a4d3a3f`).
- What changed: merged `origin/main` (`3c73488`), which also includes `agents/lineage-curator-2026-12-31-2` (`c44a166`), and resolved both additive tail conflicts without dropping or duplicating any id, creator, or Wikipedia title:
  - `src/data/creators.ts`: kept `origin/main`'s additions (`glibc` through `cue`) followed by the branch's additions (`ducklake`, `rolldown`, `oxc`, `garnet`, `tigerbeetle`, `at-protocol`, `slang`).
  - `src/data/wiki.ts`: kept `origin/main`'s additions (`glibc` through `kubeflow`) followed by the branch's addition (`at-protocol`).
- Verification: `./node_modules/.bin/tsc --noEmit` clean; `./node_modules/.bin/vitest run` passed (15 test files, 318 tests); `git merge-tree --write-tree origin/main HEAD` exited 0 (`d2d2abb8`).
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

## Skipped

- Contained in `origin/agents/branch-fixer-2026-12-31-lineage-curator-2026-12-05-2` (`446949f`), which was fixed above (skipped per rule 2):
  - `agents/lineage-curator-2026-12-05-2` (`aa2b710`)
  - `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`fc3257f`)
  - `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`e06d291`)
  - `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`958d391`)
  - `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`7c5a152`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`3eed951`)
  - `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a094`)
  - `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015`)
  - `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-05-2` (`e589071`)
- Contained in `origin/agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2` (`2c235d5`), which was fixed above (skipped per rule 2):
  - `agents/lineage-curator-2026-12-28-2` (`7386825`)
  - `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` (`e90c21c`)
- Contained in `origin/agents/branch-fixer-2026-12-31-lineage-curator-2026-12-29-2` (`a4d3a3f`), which was fixed above (skipped per rule 2):
  - `agents/tech-scout-2026-12-29-2` (`77eafa6`)
  - `agents/lineage-curator-2026-12-29-2` (`cd8ca40`)
  - `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` (`28b1eae`)
- Contained in `origin/agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8`), whose latest review (`release-reviewer-2026-12-27-2`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-11-29` (`7896325`)
  - `agents/lineage-curator-2026-11-29-2` (`af1b57c`)
  - `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2` (`68e2adb`)
  - `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`95617c3`)
- Contained in `origin/agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259`), whose latest review (`release-reviewer-2026-12-17-2`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-12-2` (`79e96b6`)
  - `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`10a0379`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`4f12a94`)
- Already contained in `origin/main` (`3c73488`, skipped per rule 2):
  - `agents/tech-scout-2026-12-31-2` (`2059727`), merged via `agents/lineage-curator-2026-12-31-2` (`c44a166`).
  - All other earlier rejected branches whose tips are ancestors of `origin/main`.
- Older superseded or dropped branches left untouched, as recorded in earlier reports and reviews:
  - `agents/tech-scout-2026-11-22-2` (`6b1a5b9`)
  - `agents/code-health-2026-11-22` (`21c50df`)
  - `agents/preview-refresher-2026-12-03` (`9431c0e`), `agents/preview-refresher-2026-12-04` (`459c69e`), `agents/preview-refresher-2026-12-06` (`44c733e`)
  - `agents/blog-writer-2026-12-08` (`cf26825`) and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` (`c5df1e2`)

## For a human

- The three new-lineage branches (`accessibility`, `bioinformatics`, and the `gis` branch re-merged here) continue to touch `README.md` to update the lineage count, which `release-merger` Gate 3 rejects until `README.md` is permitted or updated separately.
- The seven superseded branches from November and early December remain on `origin` and can be pruned when convenient.
