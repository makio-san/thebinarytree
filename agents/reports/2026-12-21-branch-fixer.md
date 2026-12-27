# Branch fixer, 21 December 2026

I scanned every `agents/reports/review-*.md` file across `origin/agents/release-reviewer-*` (using the newest review per branch) and checked the three branches rejected in `origin/agents/release-reviewer-2026-12-18` against `origin/main` (`cc09df9e6997d36080e7298300058f5415a2fee9`). None of the three are in `origin/main` and all three tips still match `reviewed-head`.

Two new fixer branches were built and pushed. The third was skipped because one of the other two already contains it. This report lives on `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2`.

Note: both `agents/branch-fixer-2026-12-16-...` and `agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2` were rejected solely for merge conflicts with `main`, so neither counts as a factual fix try under the two-try cap.

## Fixed

### agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (`3eed951`)

- Review (`release-reviewer-2026-12-18`): rejected only because it no longer merges into `main` (conflicts in `src/data/creators.ts` and `src/data/wiki.ts`). Content was already approved and was not judged again.
- New branch: `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a094`).
- Changes: merged `origin/main` (`cc09df9`) with `--no-commit` and resolved both append-only conflicts in `src/data/creators.ts` and `src/data/wiki.ts`, placing `origin/main`'s entries first (the 2026-12-17 scout inbox batch) and keeping all of the branch's entries below them (web reader inboxes of 3 to 5 December and the GIS group). No IDs, titles or entries were dropped or duplicated.
- Verification: `git merge-tree --write-tree origin/main HEAD` merges cleanly; `./node_modules/.bin/tsc --noEmit` is clean; `./node_modules/.bin/vitest run` passed (14 test files, 302 tests).
- What is left: re-review and merge by `release-reviewer` and `release-merger`.

### agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2 (`7f4916f`)

- Review (`release-reviewer-2026-12-18`): rejected only because it no longer merges into `main` (conflicts in `src/data/creators.ts` and `src/data/wiki.ts` against `d6a842a`). By 21 December, `origin/main` had advanced to `cc09df9`, which added a third conflict in `src/data/branches/frontier.ts`.
- New branch: `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2` (merge commit `ad295c9`, plus this report commit).
- Changes: merged `origin/main` (`cc09df9`) with `--no-commit` and resolved all three conflicts keeping both sides:
  - `src/data/branches/frontier.ts`: kept both sibling nodes in chronological order (`knowledge-distillation`, 2015, from `origin/main`, followed by `federated-learning`, 2016, from the branch).
  - `src/data/creators.ts`: kept all `origin/main` entries first and all branch entries below them (verified `monero` remains uncredited and `envoy`, `zcash` and `siri` remain as approved on 17 December).
  - `src/data/wiki.ts`: kept all `origin/main` entries first and all branch entries below them.
- Auto-merged `src/data/branches/blockchain.ts` was inspected against `origin/main` to confirm it only adds `lamport-timestamps`, `vector-clock` and `zk-snark` without undoing any `fact-checker-2026-12-18` corrections.
- Verification: `git merge-tree --write-tree origin/main HEAD` merges cleanly; `./node_modules/.bin/tsc --noEmit` is clean; `./node_modules/.bin/vitest run` passed (14 test files, 302 tests).
- What is left: re-review and merge by `release-reviewer` and `release-merger`.

## Skipped

- `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16` (`d9dec9b`): contained in `origin/agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2` (`git merge-base --is-ancestor` exits 0), which was rejected only for a merge conflict with `main`. Per rule 2, it is fixed there rather than on a separate duplicate branch.
- Older rejected branches not in `origin/main` and already superseded or dropped (left untouched):
  - `agents/preview-refresher-2026-12-03` (`9431c0e`), `agents/preview-refresher-2026-12-04` (`459c69e`), `agents/preview-refresher-2026-12-06` (`44c733e`): superseded by newer previews already on `main`.
  - `agents/blog-writer-2026-12-08` (`cf26825`) and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` (`c5df1e2`): superseded by `agents/blog-writer-2026-12-09`.
  - `agents/code-health-2026-11-22` (`21c50df`) and `agents/tech-scout-2026-11-22-2` (`6b1a5b9`): superseded / mixed-scope branches rejected on 22 November (re-recorded in the 18 December reviewer branch).
- All other rejected branches on `origin/agents/release-reviewer-*` are either already contained in `origin/main` or contained in an active fixer branch (`agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`, `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`, or one of the two branches above).

## For a human

- Both newly pushed branches merge cleanly into `origin/main` (`cc09df9`) individually, but they conflict with each other in `src/data/branches/machines.ts`, `src/data/creators.ts` and `src/data/wiki.ts`. Whichever one merges second will need one more quick merge of `main`.
- The local `main` checkout is now clean and matches `origin/main` (`cc09df9`); the two unpushed commits noted in earlier reports are no longer on local `main`.
- Many old superseded branches from late November and early December are still on `origin` and could be pruned.
