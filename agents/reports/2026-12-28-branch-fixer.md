# Branch fixer, 28 December 2026

I scanned every `agents/reports/review-*.md` file across `origin/agents/release-reviewer-*` (plus two older November reviews on `origin/main`) using the newest review for each branch, and checked all twenty-one rejected branches still on `origin` that are not yet in `origin/main` (`220fb92`). One branch needed work and was fixed on `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`. This report lives on that branch.

## Fixed

### agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (`600a094`)

- Review (`release-reviewer-2026-12-27-2`): rejected only because it no longer merges into `main` (content conflicts in `src/data/branches/machines.ts`, `src/data/creators.ts`, and `src/data/wiki.ts`), after `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2` reached `main` as `41f2abb`. Its content was approved in `agents/release-reviewer-2026-12-21` for the same tip and was not judged again. Because this rejection is solely for a merge conflict with `main`, it does not count as a fix attempt.
- What changed: merged `origin/main` (`220fb92`) into the branch and resolved all three additive conflicts without dropping or duplicating any id, creator, or Wikipedia title:
  - `src/data/branches/machines.ts`: kept both `tandem-nonstop` (1976, from the branch) and `ibm-as400` (1988, from `origin/main`).
  - `src/data/creators.ts`: kept all 26 entries added on `origin/main` (`j-language` through `siri`) alongside the branch's 12 entries (`ed25519` through `leaflet`).
  - `src/data/wiki.ts`: kept all 35 entries added on `origin/main` (`sailfish-os` through `capn-proto`) alongside the branch's 15 entries (`ed25519` through `leaflet`).
- Also verified the auto-merged changes in `src/data/branches/languages.ts` and `src/data/branches/security.ts` introduced no duplicate ids.
- Verification: `git merge-tree --write-tree origin/main HEAD` exits 0; `./node_modules/.bin/tsc --noEmit` is clean; `./node_modules/.bin/vitest run` passed (15 test files, 308 tests); `npm run build:demo` passed.
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

## Skipped

- Contained in `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a094`), rejected only for a merge conflict with `main`, so fixed on that branch rather than separately per rule 2:
  - `agents/lineage-curator-2026-12-05-2` (`aa2b710`)
  - `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`fc3257f`)
  - `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`e06d291`)
  - `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`958d391`)
  - `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`7c5a152`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`3eed951`)
- Contained in `origin/agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8`), whose latest review (`release-reviewer-2026-12-27-2`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-11-29` (`7896325`)
  - `agents/lineage-curator-2026-11-29-2` (`af1b57c`)
  - `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2` (`68e2adb`)
  - `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`95617c3`)
- Contained in `origin/agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259`), whose latest review (`release-reviewer-2026-12-17-2`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-12-2` (`79e96b6`)
  - `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`10a0379`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`4f12a94`)
- Older superseded or dropped branches left untouched, as recorded in earlier reports and their reviews:
  - `agents/tech-scout-2026-11-22-2` (`6b1a5b9`): mixed-scope branch carrying `code-health` commits; its own commits were already handled separately.
  - `agents/code-health-2026-11-22` (`21c50df`): superseded by `agents/code-health-2026-11-22-2`, already on `main`.
  - `agents/preview-refresher-2026-12-03` (`9431c0e`), `agents/preview-refresher-2026-12-04` (`459c69e`), `agents/preview-refresher-2026-12-06` (`44c733e`): superseded by newer link previews already on `main`.
  - `agents/blog-writer-2026-12-08` (`cf26825`) and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` (`c5df1e2`): superseded by `agents/blog-writer-2026-12-09` (already on `main`); the review explicitly says not to take them again.
- All other rejected branches on `origin/agents/release-reviewer-*` are already contained in `origin/main`.

## For a human

- The seven superseded branches from November and early December remain on `origin` and can be deleted whenever you prune stale remote agent branches.
- Two previously approved fixer branches (`agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` and `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`) remain unmerged on `origin`.
