# Branch fixer, 30 December 2026 (run 2)

I scanned every `agents/reports/review-*.md` file across `origin/agents/release-reviewer-*` and `origin/main` (using the newest review for each branch) against `origin/main` (`afb96a6`). One rejected branch needed fixing and was fixed on `agents/branch-fixer-2026-12-30-web-reader-2026-12-30`. This report lives on that branch.

## Fixed

### agents/web-reader-2026-12-30 (`6724f27`)

- Review (`origin/agents/release-reviewer-2026-12-30`, `agents/reports/review-agents-web-reader-2026-12-30.md`): rejected for three reasons:
  1. Changed files outside `web-reader`'s allowed paths (`agents/inbox/2026-12-30.md` and `agents/reports/2026-12-30-tech-scout.md`), because the branch was cut from unpushed local `agents/tech-scout-2026-12-30` commits (`07c8e17` and `9bd8a97`).
  2. Duplicated three of the six links already in `blog/2026-12-29-reading-list.md` (approved on `agents/web-reader-2026-12-29`), leaving only three unique new pieces, below the four-piece minimum for a reading list.
  3. Set `parent: linux` (1991) on `GNU C Library (glibc)` (`year: 1987`) in `agents/inbox/2026-12-30-web-reader.md` instead of `gnu-project` (1983) or `c-language` (1972).
- Sources opened to verify `GNU C Library (glibc)`:
  - `https://www.gnu.org/software/libc/` (confirms glibc is the GNU Project's core C library for the GNU system and GNU/Linux systems).
  - `https://en.wikipedia.org/wiki/Glibc` (confirms glibc is the GNU Project implementation of the C standard library, started in summer 1987 by Roland McGrath for the Free Software Foundation and the GNU operating system, four years before Linux in 1991).
- New branch: `agents/branch-fixer-2026-12-30-web-reader-2026-12-30` (built directly on `6724f27`, with fix commits `fd1bc25` and `eca857a`, plus this report commit).
- Changes:
  - Removed `agents/inbox/2026-12-30.md`, `agents/reports/2026-12-30-tech-scout.md`, and `blog/2026-12-30-reading-list.md` with `git rm` (`fd1bc25`), keeping the branch diff strictly inside `agents/**` (so `release-merger` Gate 3 allows the fixer branch to merge) and leaving the three unique articles eligible for a future `web-reader` run once a fourth qualifying piece arrives.
  - Updated `GNU C Library (glibc)` in `agents/inbox/2026-12-30-web-reader.md` from `parent: linux` to `parent: gnu-project` (matching `id: 'gnu-project'` in `src/data/branches/open-source.ts`) and added `https://www.gnu.org/software/libc/` alongside `https://en.wikipedia.org/wiki/Glibc` in `sources` (`eca857a`).
  - Updated `agents/reports/2026-12-30-web-reader.md` to record that `blog/2026-12-30-reading-list.md` was dropped after review while both verified inbox candidates remain queued (`eca857a`).
- Verification: `./node_modules/.bin/tsc --noEmit` is clean; `./node_modules/.bin/vitest run` passed (15 test files, 308 tests); `npm run build:demo` passed; `git merge-tree --write-tree origin/main HEAD` exits 0 against `origin/main` (`afb96a6`).
- What is left: re-review by `release-reviewer` and merge by `release-merger`.

## Skipped

- Contained in `origin/agents/branch-fixer-2026-12-30-lineage-curator-2026-12-05-2` (`e589071`), whose latest review (`release-reviewer-2026-12-30`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-05-2` (`aa2b710`)
  - `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`fc3257f`)
  - `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`e06d291`)
  - `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`958d391`)
  - `agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`7c5a152`)
  - `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`3eed951`)
  - `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`600a094`)
  - `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015`)
- Contained in `origin/agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` (`e90c21c`), whose latest review (`release-reviewer-2026-12-30`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-28-2` (`7386825`)
- Contained in `origin/agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` (`28b1eae`), whose latest review (`release-reviewer-2026-12-30`) is `approve` (skipped per rule 2):
  - `agents/lineage-curator-2026-12-29-2` (`cd8ca40`)
  - `agents/tech-scout-2026-12-29-2` (`77eafa6`)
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
- Note: `agents/web-reader-2026-12-29` (`a3a776f`) was re-approved on `origin/agents/release-reviewer-2026-12-30` and is no longer rejected. All other rejected branches on `origin/agents/release-reviewer-*` are already contained in `origin/main`.

## For a human

- The two unpushed `tech-scout-2026-12-30` commits (`07c8e17` and `9bd8a97`) that had leaked into `agents/web-reader-2026-12-30` were removed from this fixer branch via `git rm` so the `web-reader` inbox candidates can merge cleanly. If you want those morning scout candidates on `origin`, they can be pushed on a `tech-scout` branch separately (note `origin/agents/tech-scout-2026-12-30-2` already exists for the afternoon run).
- The seven superseded branches from November and early December remain on `origin` and can be pruned when convenient.
