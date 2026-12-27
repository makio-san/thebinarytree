# Branch fixer, 27 December 2026

I scanned every `agents/reports/review-*.md` file across `origin/agents/release-reviewer-*` using the newest review for each branch, and checked all twenty rejected branches still on `origin` that are not yet in `origin/main` (`015c63a`). One branch needed work and was fixed on `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`. This report lives on that branch.

## Fixed

### agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (`95617c3`)

- Review (`release-reviewer-2026-12-21`): rejected only because it no longer merges into `main` (content conflict in `src/data/branches/operating-systems.ts`). Its content was approved in `agents/release-reviewer-2026-12-10-2` for the same tip and was not judged again. Because this rejection is solely for a merge conflict with `main`, it does not count as a factual fix try under the two-try cap.
- New branch: `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (merge commit `ebe5f1f`, plus this report commit).
- Changes: merged `origin/main` (`015c63a`) with `--no-commit` and resolved the single conflict in `src/data/branches/operating-systems.ts` under `windows-nt`, keeping both sibling entries in chronological order: `win32` (Win32 API, 1993, from `origin/main`) followed by `reactos` (ReactOS, 1998, from the branch).
- Auto-merged files checked against `origin/main`: `git diff --stat origin/main` matches the branch's exact 20 files (`505 insertions, 70 deletions`), preserving the `accessibility` lineage, `README.md` and `src/data/index.ts` lineage count (twenty-one), all entries in `src/data/creators.ts` and `src/data/wiki.ts`, and all branch nodes (`data-stores.ts`, `foundations.ts`, `languages.ts`, `tools.ts`, `web-platform.ts`) with no dropped or duplicated ids or keys.
- Verification: `git merge-tree --write-tree origin/main HEAD` exits 0; `./node_modules/.bin/tsc --noEmit` is clean; `./node_modules/.bin/vitest run` passed (15 test files, 304 tests); `npm run build:demo` passed.
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

## Skipped

- Contained in `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (rejected only for a merge conflict with `main`, so fixed on that branch rather than separately per rule 2):
  - `agents/lineage-curator-2026-11-29` (`7896325`)
  - `agents/lineage-curator-2026-11-29-2` (`af1b57c`)
  - `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2` (`68e2adb`)
- Contained in `origin/agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a094`), whose latest review (`release-reviewer-2026-12-21`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-05-2` (`aa2b710`)
  - `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`fc3257f`)
  - `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`e06d291`)
  - `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`958d391`)
  - `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`7c5a152`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`3eed951`)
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
- Two previously approved fixer branches (`agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` and `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`) are still unmerged on `origin`; if `origin/main` has moved past them since their reviews, the next full `release-reviewer` sweep will re-check whether they still merge cleanly.
