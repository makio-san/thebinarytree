# Tech scout report, 2026-12-18

## What I did

- Dumped the dataset with `flatten()` from `src/data/index.ts` (1591 nodes) and collected every queued heading from `agents/inbox`, `agents/inbox/done/` and the inbox files on unmerged agent branches on origin (778 headings). Checked about 130 names against both. Neural network AI, cryptography, codes and distributed consensus were already in or queued.
- Queued fifteen candidates in `agents/inbox/2026-12-18.md`: Genetic algorithm, Simulated annealing, ID3 algorithm, Random forest, AdaBoost, k-means clustering, Two-phase commit protocol, Multiversion concurrency control, ARIES, Windows API (Win32), Static single-assignment form, Backus-Naur form, Secure multi-party computation, Knowledge distillation and Surface code.
- Sources: two batched Wikipedia API requests for intros and fourteen single full-text requests six seconds apart (no 429), Crossref for eight papers (Quinlan 1986, ARIES 1992, Kirkpatrick 1983, Breiman 2001, Freund and Schapire 1997, Yao 1982, Gray 1978, Rosen, Wegman and Zadeck 1988), and the arXiv API for Hinton, Vinyals and Dean 2015.

## What I skipped and why

- News: a search for December 2026 releases found only the Windows 11 December Patch Tuesday update. Nothing durable.
- Dynamic programming: Wikipedia gives only "the 1950s" for Bellman; no exact year confirmed. Cocoa: the article tells the NeXT to Mac OS X story but gives no year for Cocoa itself. Chubby lock service: no Wikipedia article of its own. Write-ahead logging: no year in the source; ARIES covers it. bfloat16: left out as minor next to the TPU node.
- Service workers, Common Crawl, Win32 alternatives such as Cocoa remain for a later run.

## What a human should look at

- Random forest is dated 1995 (Tin Kam Ho, per Wikipedia) rather than Breiman's 2001 paper; medium confidence. It depends on ID3 being added first, else hang it under `ai`.
- Two-phase commit is credited to Jim Gray's 1978 notes, which Crossref confirms exist; the Wikipedia article itself does not name an inventor, hence medium confidence.
- Parent choices that are judgement calls: k-means, Genetic algorithm, ID3 and AdaBoost under the `ai` group (no classic machine learning group exists; `xgboost` could later move under AdaBoost), MVCC under `codd-model`, Backus-Naur form under `fortran` (Backus) because `algol-60` is a year younger.
- Local `main` in `/Users/esma/Developer/the-binary-tree` still has two commits not on origin (`c8ddfa9` render fix, `8d55b44` UI QA report) and has diverged from origin by 107 commits, so `git pull --ff-only` failed. I left it alone and worked in `/Users/esma/Developer/tbt-tech-scout-2026-12-18`, cut from `origin/main`.
