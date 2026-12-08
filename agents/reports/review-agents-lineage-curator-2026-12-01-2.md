branch: agents/lineage-curator-2026-12-01-2
reviewed-head: a2d4f6663d086354caab94992fb7c7098ba68318
verdict: approve

## Reasons

Twenty nodes with titles and creators, taken from four inbox files, the processed files moved to `agents/inbox/done/`, and a report. The branch is cut from `agents/tech-scout-2026-12-01-2` (approved above) so it contains that branch. Parent changes from the inbox (RAG, chain-of-thought, vLLM and Agent2Agent under `llm`) are explained and sensible. Every node year sits after its parent's.

## Checked

- Rules: every commit authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer or co-author line, no em or en dashes in added lines, no secrets, node_modules or stray files.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` passes, `vite build --config vite.demo.config.ts` succeeds. The branch is cut from the current `main`, so this is also the merged result.
- `git merge-tree --write-tree origin/main` against `25b56e0d72b35d61e9e445cf85519ad0d4b1ea98`: merges cleanly.
- Parents read from the built tree: gpt-4 under gpt-3, gpt-5 under gpt-4, flashattention under transformer, alphafold-3 under alphafold-2, sha-1 under integrity, argon2 under password-hashing, totp under two-factor, ml-dsa under post-quantum, saml under ldap, swiftui under swift, jetpack-compose under kotlin, elm under haskell, typst under latex, hindley-milner under lambda-calculus, rust-for-linux under linux, open-source-ai-definition under open-source-definition.
- Facts against Wikipedia opened today:
  - `argon2`: 2015 Password Hashing Competition winner, by Alex Biryukov, Daniel Dinu and Dmitry Khovratovich of the University of Luxembourg (Argon2). Correct.
  - `hindley-milner`: Hindley 1969, Milner's Algorithm W 1978, Damas's completeness proof 1982, first implemented in ML (Hindley-Milner type system). Correct.
  - `saml`: SAML 1.0 an OASIS Standard in November 2002 (Security Assertion Markup Language). Correct.
  - `elm`: Evan Czaplicki's thesis in 2012, "no runtime exceptions in practice" (Elm). Correct.
  - `gpt-5`: 7 August 2025, preceded by GPT-4 (GPT-5). Correct.
  - `sha-1`: NSA design, 160 bit, phase out by 2030 (SHA-1). Correct.
  - `totp`: extends HOTP, RFC 6238 (Time-based one-time password). Correct.
  - `typst`: TU Berlin theses, compiler open source in March 2023 (Typst). Year 2023 is the public release; Wikipedia says the theses were published in 2022, which the summary covers. Acceptable.

## For a human

- `agents/lineage-curator-2026-12-01` (approved this morning) and this branch both append to `creators.ts` and `wiki.ts`; whichever merges second may conflict, and the merged tree may trip the layout precision test the branch fixer keeps reporting.
