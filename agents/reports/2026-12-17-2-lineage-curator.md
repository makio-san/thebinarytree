# Lineage curator, 2026-12-17 (second run)

Branch `agents/lineage-curator-2026-12-17-2`, cut from `origin/agents/tech-scout-2026-12-17-2` (9883971, which sits on the current `origin/main` tip 3faf767) so that its inbox file could be read. Twenty-two nodes added.

## Which inbox files

Every older open inbox file is already handled on an unmerged curator or fixer branch (2026-11-28/29 lineages and scout files, 2026-12-05 and 2026-12-12 lineages, 2026-12-14, 2026-12-16 and 2026-12-16-2) or holds only entries marked `skipped:`. I left those alone to avoid duplicate ids and took the two files no branch touches: `2026-12-17.md` (scout, first run, already on `main`) and `2026-12-17-2.md` (scout, second run, only on its own branch). Both are now in `agents/inbox/done/`.

## Added

| Id | Year | Parent | File | Source opened |
| --- | --- | --- | --- | --- |
| `viterbi-algorithm` | 1967 | `information-theory` | foundations.ts | Wikipedia, Viterbi algorithm (History, Viterbi 1967 IEEE Trans. IT) |
| `cyclic-redundancy-check` | 1961 | `hamming-code` | foundations.ts | Wikipedia, Cyclic redundancy check (Peterson, Proc. IRE, January 1961; SSE4.2 CRC32 in 2008) |
| `polar-codes` | 2008 | `ldpc` | foundations.ts | arXiv 0807.3917 (Arıkan, 24 July 2008); Wikipedia, Polar code (3GPP, November 2016) |
| `petri-net` | 1962 | `theory` | foundations.ts | Wikipedia, Petri net |
| `hoare-logic` | 1969 | `theory` | foundations.ts | Wikipedia, Hoare logic |
| `separation-logic` | 2001 | `hoare-logic` | foundations.ts | Wikipedia, Separation logic (papers 1999, 2001, 2002; Infer) |
| `abstract-interpretation` | 1977 | `theory` | foundations.ts | Crossref 10.1145/512950.512973 (Cousot and Cousot, POPL 1977); Wikipedia |
| `model-checking` | 1981 | `theory` | foundations.ts | Wikipedia, Model checking (Clarke and Emerson 1981, Queille and Sifakis 1982, 2007 Turing Award) |
| `garbage-collection` | 1959 | `lisp` | languages.ts | Wikipedia, Garbage collection (computer science) |
| `isabelle` | 1986 | `ml` | languages.ts | Wikipedia, Isabelle (proof assistant), infobox release 1986 with Paulson's 1986 paper |
| `fuzzing` | 1988 | `lint` | tools.ts | Wikipedia, Fuzzing |
| `operational-transformation` | 1989 | `nls` | peripherals.ts | Wikipedia, Operational transformation |
| `mnist` | 1994 | `backpropagation` | frontier.ts | Wikipedia, MNIST database ("constructed sometime before summer 1994") |
| `adam-optimizer` | 2014 | `backpropagation` | frontier.ts | arXiv 1412.6980 (Kingma and Ba, 22 December 2014) |
| `lora` | 2021 | `transformer` | frontier.ts | arXiv 2106.09685; Wikipedia, LoRA (machine learning) |
| `speculative-decoding` | 2022 | `transformer` | frontier.ts | Wikipedia, Speculative decoding (Leviathan, Kalman, Matias, November 2022) |
| `segment-anything` | 2023 | `vision-transformer` | frontier.ts | arXiv 2304.02643; Wikipedia, Segment Anything |
| `wavenet` | 2016 | `alexnet` | frontier.ts | Wikipedia, WaveNet |
| `stockfish` | 2008 | `deep-blue` | frontier.ts | Wikipedia, Stockfish (chess) (Stockfish 1.0, November 2008) |
| `transmon` | 2007 | `quantum` | frontier.ts | Wikipedia, Transmon |
| `top500` | 1993 | `supercomputers` | frontier.ts | Wikipedia, TOP500 |
| `byte-pair-encoding` | 1994 | `lz77` | media.ts | Wikipedia, Byte-pair encoding; arXiv 1508.07909 (Sennrich, Haddow, Birch, 2015) |

All 22 Wikipedia titles resolve (two batched requests, then one batched content request, 4 to 5 seconds apart, no 429). `Adam (optimizer)` is a redirect to the Adam section of Stochastic gradient descent; that is the title stored. Creators added for twenty nodes; WaveNet and TOP500 have none, because the sources I opened name DeepMind and the project rather than people.

## Choices that differ from the scout

- MNIST goes under `backpropagation`, as the scout proposed, not under `lenet`: the tree's LeNet node is the 1998 LeNet-5, which came after MNIST.
- Eras: CRC, Viterbi, Petri net and Hoare logic use `theory` like their siblings in foundations, not `transistor` or `integrated`.
- Isabelle goes under `ml` beside Rocq and Lean.

## Dropped as a duplicate

- Spanner (2026-12-17): the `newsql` node already leads with Spanner and carries the title Spanner (database). Marked `dropped:` in the done file.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` is still 2 commits ahead of `origin/main` (c8ddfa9, 8d55b44), so `git pull --ff-only` refused. I did not touch it and worked in a separate worktree, `/Users/esma/Developer/tbt-lineage-curator-2026-12-17-2`.
- This branch contains the tech scout's second run of 17 December (its inbox file and report), because it was cut from that branch. If the reviewer merges this one first, the scout branch becomes a no-op.

Type check and all 293 tests pass.
