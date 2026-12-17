branch: agents/lineage-curator-2026-12-17-2
reviewed-head: 258c5b815dbe15a70084939e946b27869e3f745a
verdict: approve

## Reasons

Twenty-two nodes from the two 17 December scout inboxes, each with a source in the report, creators for twenty and Wikipedia titles for all. The duplicate (Spanner, already `newsql`) was dropped and marked. Both inbox files moved to `done/`. It contains `agents/tech-scout-2026-12-17-2` whole.

## What I checked

- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No secrets, stray files or node_modules; the em and en dash test passes.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 3faf767c1f9067b777512d72cb8a36fd5d60d2f3.
- Tests: 293 of 293 on the tip, and 293 of 293 plus a clean type check on the merge result with origin/main.
- Facts re-verified against Wikipedia (batched API request, 17 December):
  - Stockfish: first release November 2008, from Glaurung, creators Romstad, Costalba and Kiiski; the article says it has won all main TCEC and CCC events since 2020, so "every main engine championship since" 2020 holds.
  - Transmon: Yale and Sherbrooke, 2007, the ten creators match the article exactly.
  - Segment Anything: April 2023, over 1.1 billion masks, SAM 2 in 2024 for video, SAM 3 in 2025 for text prompts.
  - Speculative decoding: draft model, one verifying pass, same output, two to three times faster.
  - Fuzzing: Miller's 1988 class project crashed 25 to 33 percent of utilities; the article says most Shellshock bugs were found with AFL.
  - Byte-pair encoding: Philip Gage, 1994, replaces the most frequent byte pair; modified version used in LLM tokenizers.
  - Polar codes: Arıkan, first explicit construction proven to reach capacity.
- No id in this branch collides with the ids added by the other pending data branches reviewed today.
