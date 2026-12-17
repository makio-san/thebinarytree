branch: agents/tech-scout-2026-12-17
reviewed-head: 9276e7c20825e5b638a1976dc265d9caadda4136
verdict: approve

## Reasons

Adds only `agents/inbox/2026-12-17.md` and its report. Ten candidates; every parent exists on main (bigtable, information-theory, hamming-code, ldpc, backpropagation, lz77, transformer, vision-transformer, quantum) and none of the ten is in the tree yet.

## Facts checked (Wikipedia wikitext through the API today, one batched request)

- Spanner: first described by Google in 2012 (Corbett, Dean et al.), global transactions and strongly consistent reads, available on Google Cloud Platform as Cloud Spanner in 2017. Correct.
- Viterbi algorithm: proposed by Andrew Viterbi in 1967 for convolutional codes; used in CDMA and GSM, dial-up modems, deep space links and speech recognition. Correct.
- Cyclic redundancy check: first proposed by W. Wesley Peterson in 1961; Ethernet, PKZIP and PNG among its users; Intel's CRC32 instruction in SSE4.2, first in Nehalem Core i7, November 2008. Correct.
- Transmon: developed by the ten named people at Yale and Sherbrooke in 2007; the article calls it the default qubit in most large processors including Google's Willow, and cites IBM and Rigetti devices. Correct.
- Also read: Byte-pair encoding (Gage, C Users Journal 1994), LoRA (introduced 2021 by Microsoft researchers, Hu et al.), Polar codes (first explicit construction proven to reach capacity, Arıkan). The scout marks polar codes as medium confidence, which is fair since its sources are arXiv only.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 288 of 288.
