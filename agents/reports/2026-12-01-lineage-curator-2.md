# Lineage curator, 2026-12-01 (second run)

Branch `agents/lineage-curator-2026-12-01-2`, cut from `agents/tech-scout-2026-12-01-2` (not yet merged) so its inbox file could be read.

## Which inbox files

Most open inbox files are already claimed by unmerged curator or fixer branches (2026-11-21, 2026-11-24, 2026-11-25-2, 2026-11-28, 2026-11-29, 2026-11-29-2, 2026-11-30-2, 2026-12-01). I left those alone and took the ones nobody had touched, oldest first:

- `2026-11-27-2.md`: SHA-1, held back earlier only because of the layout precision test.
- `2026-11-30.md`: SAML, held back for the same reason.
- `2026-11-30-web-reader.md`: TOTP, Argon2.
- `2026-12-01-2.md`: all thirteen entries.
- `2026-12-01-web-reader.md`: all three entries.

With all twenty nodes in, `test/layout.test.ts` passes, so SHA-1 and SAML went in too.

## Added (20 nodes)

| id | parent | year | source opened |
| --- | --- | --- | --- |
| `gpt-4` | `gpt-3` | 2023 | Wikipedia GPT-4 |
| `gpt-5` | `gpt-4` | 2025 | Wikipedia GPT-5 |
| `retrieval-augmented-generation` | `llm` | 2020 | Wikipedia, arXiv 2005.11401 |
| `chain-of-thought` | `llm` | 2022 | arXiv 2201.11903 |
| `vllm` | `llm` | 2023 | arXiv 2309.06180 |
| `agent2agent` | `llm` | 2025 | Wikipedia Agent2Agent |
| `flashattention` | `transformer` | 2022 | arXiv 2205.14135 |
| `alphafold-3` | `alphafold-2` | 2024 | Wikipedia AlphaFold |
| `sha-1` | `integrity` | 1995 | Wikipedia SHA-1 |
| `argon2` | `password-hashing` | 2015 | Wikipedia Argon2 |
| `totp` | `two-factor` | 2011 | RFC 6238 header, Wikipedia |
| `ml-dsa` | `post-quantum` | 2024 | Wikipedia ML-DSA |
| `saml` | `ldap` | 2002 | Wikipedia SAML |
| `swiftui` | `swift` | 2019 | Wikipedia SwiftUI |
| `jetpack-compose` | `kotlin` | 2021 | Wikipedia Jetpack Compose |
| `elm` | `haskell` | 2012 | Wikipedia Elm |
| `typst` | `latex` | 2023 | Wikipedia Typst |
| `hindley-milner` | `lambda-calculus` | 1969 | Wikipedia Hindley-Milner type system |
| `rust-for-linux` | `linux` | 2022 | Wikipedia Rust for Linux |
| `open-source-ai-definition` | `open-source-definition` | 2024 | Wikipedia Open Source Initiative, opensource.org definition page |

Wikipedia titles were checked in two batched API requests (all resolve; SAML and Hindley-Milner via redirects). Creators come from the arXiv author lists and the Wikipedia articles.

## Choices that differ from the inbox

- Retrieval-augmented generation and chain-of-thought hang under `llm`, not `transformer` and `gpt-3`: both are techniques for large language models in general (the chain-of-thought paper used GPT-3, LaMDA and PaLM).
- vLLM also goes under `llm`, since it is a serving engine for them. No Wikipedia title; the scout's suggestion was a section of another article. Its summary leaves out the SOSP venue, which I did not see in a source I opened.
- Agent2Agent goes under `llm` beside the Model Context Protocol, not under it: Wikipedia describes the two as complementary, and nothing says A2A descends from MCP. Kind is `concept`, matching MCP.
- FlashAttention has no Wikipedia title (only a section of the Transformer article).
- SwiftUI and Jetpack Compose are `component`, like React, rather than `language`.
- Hindley-Milner is dated 1969 under `lambda-calculus`, era `theory`; the 1978 Milner date is in the summary.
- SHA-1 uses era `network` (1995 is before the `modern` span starts).
- TOTP has no creators entry: RFC 6238 gives only initials (D. M'Raihi, S. Machani, M. Pei, J. Rydell), and I found no source I opened that gives the first names.
- GPT-4's real predecessor is GPT-3.5, which the tree lacks, so it hangs under `gpt-3`.

## Skipped

Nothing from the files taken. Still in the inbox with earlier `skipped:` notes: Minecraft, World of Warcraft, SimCity and Second Life (no honest parent until a games or online worlds lineage exists), and the regular expression entry (already on an unmerged branch).

## For a human

- Many curator branches are waiting to merge (2026-11-21 through 2026-12-01). This branch appends next to some of the same places, so expect conflicts in `wiki.ts` and `creators.ts` when they land; the fixer should handle them.
- `ml-dsa` mentions nothing about ML-KEM, which is on the unmerged `agents/lineage-curator-2026-12-01` branch, so the two do not depend on each other.

Type check and the full test suite (184 tests) pass.
