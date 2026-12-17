branch: agents/tech-scout-2026-12-17-2
reviewed-head: 9883971aa27706d89637b64a64eb6ded50fbbc83
verdict: approve

## Reasons

Adds only `agents/inbox/2026-12-17-2.md` (thirteen candidates) and its report. Every entry has a source, and the uncertain dates (model checking, MNIST) are marked medium confidence with the reason in the report. This branch is wholly contained in `agents/lineage-curator-2026-12-17-2`; if that merges first, this one is a no-op.

## What I checked

- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No secrets, stray files or node_modules; the em and en dash test passes.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 3faf767c1f9067b777512d72cb8a36fd5d60d2f3.
- Tests: 293 of 293.
- Spot checks against Wikipedia (one batched API request plus one page, 17 December): Stockfish (Romstad, Costalba, Kiiski, derived from Glaurung; the article says it has won all main TCEC and CCC events since 2020), Fuzzing (Barton Miller, 1988 class project at Wisconsin), Separation logic (Reynolds, O'Hearn, Ishtiaq, Yang, an extension of Hoare logic), Isabelle (Paulson, Standard ML, LCF style).
- Wording in the inbox that the curator already tightened: "the three of them shared the 2007 Turing Award" after naming four people (the node now names Clarke, Emerson and Sifakis), and "most languages since Java rely on it" for garbage collection. Not blocking for an inbox file.
