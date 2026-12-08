branch: agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2
reviewed-head: 9b482e1a6bdf705cac2117408a1ee27d6dfecc9e
verdict: approve

## Original rejection and how it is dealt with

`agents/lineage-curator-2026-12-01-2` was rejected only because it no longer merged into main (`security.ts`, `creators.ts`, `wiki.ts`). The fixer merged origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268 into it (255474b). `git show --remerge-diff` shows both sides kept: Elm beside Agda under Haskell, ML-DSA beside ML-KEM under post-quantum cryptography, and both sides' creators and Wikipedia titles. The branch now merges cleanly into origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268.

## New facts in the merge, checked

- `ml-dsa`: IACR ePrint 2017/633 ("CRYSTALS -- Dilithium: Digital Signatures from Module Lattices") lists exactly Ducas, Lepoint, Lyubashevsky, Schwabe, Seiler and Stehlé, as credited.
- `totp`: RFC 6238 header lists M'Raihi, Machani, Pei and Rydell.
- `sha-1`: Wikipedia infobox, designers National Security Agency.
- `rust-for-linux`: Wikipedia infobox developer lists Miguel Ojeda.
- `gpt-4`, `gpt-5`: OpenAI.

## Checked and fine

- Type check, 226 of 226 tests and the demo build pass in a throwaway worktree.
- All commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes; only data, inbox and report files changed.
