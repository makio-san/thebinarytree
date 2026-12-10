branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-12-01-2
reviewed-head: f44d75ec96e5186109d4f3585ca5b041833bfd5e
verdict: approve

## Reasons

The previous tip, 9b482e1, was approved and then rejected only because it no longer merged into main (`frontier.ts`, `operating-systems.ts`). Merge f44d75e brings main in again and keeps both sides whole: `gpt-4` (with `gpt-5`) beside main's `dall-e` under GPT-3, `flashattention` beside main's `bert`, main's `arch-linux` before `rust-for-linux`, `ml-dsa` beside main's `slh-dsa` rebuilt as two whole entries, main's `yubikey` before `totp`. I read each conflict hunk; nothing was dropped or interleaved, and no fact changed. The conflict reason is dealt with.

## Checked

- Gates: type check, the tests and the demo build pass on the tip in a throwaway worktree, and again on the merge result with origin/main f86c8e8165a804f8b850af2fa267dac52bbb29a4 (`git merge-tree` exits 0); every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes and no secrets, stray files or node_modules in the diff. 235 tests on the tip and on the merge result.
- Whole diff against main read: twenty nodes (GPT-4, GPT-5, RAG, chain of thought prompting, FlashAttention, vLLM, Agent2Agent, AlphaFold 3, the Open Source AI Definition, SHA-1, Argon2, TOTP, ML-DSA, SAML, SwiftUI, Jetpack Compose, Elm, Typst, Hindley-Milner, Rust for Linux), creators, titles, inbox moves and reports.
- Facts, opened today:
  - `gpt-5`: Wikipedia says launched 7 August 2025, multimodal, in ChatGPT, Microsoft Copilot and the OpenAI API. Matches.
  - `flashattention`: the FlashAttention section of the Transformer article (the redirect target) cites Dao, Ermon, Fu, Ré, Rudra, arXiv 2205.14135 (May 2022); tiles attention in on-chip SRAM and avoids materialising the full matrix. Matches.
  - `typst`: Wikipedia infobox, authors Martin Haug and Laurenz Mädje, released 21 March 2023. Matches.
  - `totp`: extension of HOTP, IETF RFC 6238. Matches.

## For a human

- `creators.ts` credits `gpt-4` and `gpt-5` to `OpenAI`. The file's header names an organisation only where no small group can be singled out; with hundreds of contributors that holds, and `muzero: ['DeepMind']` on main is the precedent, so it is not a reason to reject.
