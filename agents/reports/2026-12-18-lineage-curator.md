# Lineage curator, 2026-12-18

Branch `agents/lineage-curator-2026-12-18`, cut from `origin/agents/tech-scout-2026-12-18` (67d4f83, on top of the current `origin/main`) so that its inbox file could be read. Fifteen nodes added, none skipped.

## Which inbox files

Every older open inbox file is already handled on an unmerged curator or fixer branch (2026-11-28/29, 2026-12-05 and 2026-12-12 lineages and scout files, 2026-12-14, 2026-12-15-2, 2026-12-16 and 2026-12-16-2) or holds only entries marked `skipped:`. I left those alone to avoid duplicate ids and took the one file no branch touches: `2026-12-18.md`. It is now in `agents/inbox/done/`. Before writing, I checked every new id against `src/data` and against the diffs of all unmerged agent branches; none was taken.

## Added

| Id | Year | Parent | File | Source opened |
| --- | --- | --- | --- | --- |
| `genetic-algorithm` | 1975 | `ai` | frontier.ts | Wikipedia, Genetic algorithm (Holland, Adaptation in Natural and Artificial Systems, 1975) |
| `k-means` | 1957 | `ai` | frontier.ts | Wikipedia, K-means clustering (Lloyd at Bell Labs 1957, MacQueen 1967) |
| `id3-algorithm` | 1986 | `ai` | frontier.ts | Crossref 10.1007/BF00116251 (Quinlan, Machine Learning, March 1986); Wikipedia, ID3 algorithm |
| `random-forest` | 1995 | `id3-algorithm` | frontier.ts | Wikipedia, Random forest (Ho 1995); Crossref 10.1023/A:1010933404324 (Breiman 2001) |
| `adaboost` | 1995 | `ai` | frontier.ts | Wikipedia, AdaBoost (1995, 2003 Gödel Prize) |
| `knowledge-distillation` | 2015 | `backpropagation` | frontier.ts | arXiv 1503.02531 (Hinton, Vinyals, Dean, 9 March 2015) |
| `surface-code` | 1997 | `quantum-error-correction` | frontier.ts | Wikipedia, Surface code (Kitaev toric code 1997, Google distance 7 on Willow) |
| `simulated-annealing` | 1983 | `monte-carlo` | machines.ts | Crossref 10.1126/science.220.4598.671 (Science, May 1983); Wikipedia, Simulated annealing |
| `two-phase-commit` | 1978 | `system-r` | data-stores.ts | Crossref 10.1007/3-540-08755-9_9 (Gray, Notes on Data Base Operating Systems, 1978); Wikipedia, Jim Gray (lists the two-phase commit protocol) |
| `mvcc` | 1978 | `codd-model` | data-stores.ts | Wikipedia, Multiversion concurrency control (Reed's 1978 dissertation, cited by Bernstein and Goodman 1981) |
| `aries` | 1992 | `acid` | data-stores.ts | Crossref 10.1145/128765.128770 (ACM TODS, March 1992, five authors); Wikipedia, ARIES |
| `win32` | 1993 | `windows-nt` | operating-systems.ts | Wikipedia, Windows API (Win32 introduced with Windows NT 3.1, widespread with Windows 95) |
| `ssa-form` | 1988 | `compilers-tools` | tools.ts | Crossref 10.1145/73560.73562 (Rosen, Wegman, Zadeck, POPL 1988); Wikipedia, Static single-assignment form |
| `bnf` | 1959 | `algol-line` | languages.ts | Wikipedia, Backus-Naur form (Backus 1959 for ALGOL 58, Naur for the ALGOL 60 report) |
| `secure-mpc` | 1982 | `public-key` | security.ts | Crossref 10.1109/SFCS.1982.38 (Yao, FOCS, November 1982); Wikipedia, Secure multi-party computation |

All fifteen Wikipedia titles resolve (one batched request); `Backus-Naur form` resolves through a redirect to the en dash title, so the hyphen form is stored. Creators were added for every node except `win32`.

## Changes from the inbox

- `bnf` goes under `algol-line` instead of `fortran`. The source says Backus wrote it to define ALGOL 58 and Naur used it for ALGOL 60, so the ALGOL line is its real parent; Fortran shares only the author.
- `knowledge-distillation`: dropped the scout's "building on model compression from 2006", which the sources I opened do not state.
- `mvcc`: dropped "MIT" and "Oracle, InterBase" from the summary for the same reason.
- `origin` is set only where a source I opened names the place (`k-means`, Bell Labs; `win32`, Microsoft). The rest have none rather than a guess.

## For a human to look at

- `random-forest` sits under `id3-algorithm` as the tree's only decision tree learner. Ho's and Breiman's forests do not use ID3 itself, so this is a "decision trees lead to forests" link, not a direct descent.
- `two-phase-commit` under `system-r` follows Gray's work there; the Notes are a general survey, not a System R paper.
- This run used a separate worktree (`/Users/esma/Developer/the-binary-tree-wt-curator-1218`) because the shared checkout's local `main` has two commits that are not on `origin/main` (8d55b44 UI QA report, c8ddfa9 studio environment fix) and cannot fast-forward. Local `main` was left untouched.

Type check and the full suite (297 tests) pass.
