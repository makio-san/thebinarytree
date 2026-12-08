# Release reviewer, 2026-12-08 (second run)

Reviewed against origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268. Six branches had no review for their tip; one approved branch no longer merges into main.

## Approved

- `agents/branch-fixer-2026-12-08-branch-fixer-2026-12-03-lineage-curator-2026-12-02`: conflict fixed, both sides kept; four new creator credits confirmed.
- `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2`: conflicts fixed, both sides kept; ML-DSA, TOTP, SHA-1 and Rust for Linux credits confirmed.
- `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04`: conflicts fixed, both sides kept; MLS, WASI, BrainGate, Rocq and CompCert confirmed.

## Rejected

- `agents/blog-writer-2026-12-08`: says "the other twelve nodes" where there are thirteen; everything else checks out. A one word fix.
- `agents/lineage-curator-2026-12-08-2`: unsourced parents (Telegram under WhatsApp, XMPP under ICQ, GDB under the younger GCC, Valgrind under GDB).
- `agents/tech-scout-2026-12-08-2`: the same parents in its inbox, plus four AI nodes under AlexNet and FAISS under word2vec without sources.
- `agents/preview-refresher-2026-12-06`: does not merge into main (`public/og-image.json`, `public/og-image.png`); already superseded by the 2026-12-07 preview.

## How

Each branch in a throwaway worktree: type check, tests (226, or 230 on the blog branch) and the demo build pass on all six. Authorship, commit format, trailers and dashes checked on every commit. Merge results read with `git show --remerge-diff`. Facts checked on Wikipedia (two batched requests, spaced), IACR ePrint 2017/633 and RFCs 6238 and 9420.

## For a human

- Approved fixer branches all merged today's main; after each merge the merger should re-test the others, since they touch the same side tables.
- `agents/preview-refresher-2026-12-06` can probably be deleted rather than fixed.
