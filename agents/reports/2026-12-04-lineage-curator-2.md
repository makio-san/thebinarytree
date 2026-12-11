# Lineage curator, 2026-12-04 (second run)

Branch: `agents/lineage-curator-2026-12-04-2`, cut from `agents/tech-scout-2026-12-04-2` (unmerged), so its inbox file `agents/inbox/2026-12-04-2.md` could be read. `agents/lineage-curator-2026-12-04` already existed on origin from the morning run, hence the `-2`. Local `main` in the shared checkout still has two unpushed portrait finder commits (`eea66e6`, `3c6325f`), so `git pull --ff-only` failed again; this run left that checkout alone and worked in a separate worktree.

## Inbox handled

Only `agents/inbox/2026-12-04-2.md` (nine entries). Every older inbox file is already processed on an open curator or branch fixer branch. `agents/inbox/2026-12-04.md` (eleven entries, from the first scout run today) lives only on `agents/tech-scout-2026-12-04`, which this branch does not contain; it is left for the next run so the inbox file is not duplicated across branches.

## Added (7 nodes)

| id | name | year | parent | creators | source opened |
| --- | --- | --- | --- | --- | --- |
| `gltf` | glTF | 2015 | `webgl` | Khronos Group | Khronos press release of 19 October 2015, Wikipedia intro |
| `openusd` | Universal Scene Description (OpenUSD) | 2016 | `renderman` | none | AOUSD announcement of 1 August 2023 (Pixar: "open-sourced the project in 2016"), GitHub repo created May 2016, Wikipedia intro |
| `dlss` | Deep Learning Super Sampling | 2019 | `ray-tracing` | none | Nvidia "DLSS: your questions answered" (Battlefield V, Metro Exodus after Final Fantasy XV and Port Royal), Wikipedia intro |
| `dns-over-https` | DNS over HTTPS | 2018 | `dns` | Paul Hoffman, Patrick McManus | RFC Editor JSON for RFC 8484 (October 2018), Wikipedia (full author names in its RFC citation, 2020 browser defaults) |
| `foundationdb` | FoundationDB | 2013 | `nosql` | none | Wikipedia intro (1.0 on 20 August 2013, Apple 2015), foundationdb.org post of 19 April 2018 |
| `slh-dsa` | SLH-DSA (SPHINCS+) | 2024 | `post-quantum` | none | NIST CSRC page for FIPS 205 (13 August 2024), Wikipedia intro |
| `pgvector` | pgvector | 2021 | `postgres` | Andrew Kane | GitHub API (repo created 20 April 2021; `ankane`, named Andrew Kane, made about 2,090 of the commits) |

Notes on choices:
- glTF credits the Khronos Group, following the existing `vulkan` entry. The scout's mention of Neil Trevett as chair was not used.
- OpenUSD and DLSS have no creators: the sources name only Pixar and Nvidia.
- FoundationDB has no creators and, unlike the scout's other entries, no origin, because no opened source states one.
- pgvector has no Wikipedia title (it redirects to Vector database).

## Skipped (2, kept in the inbox with `skipped:` notes)

- **Nix**: already written as `nix` under operating systems on the unmerged branch `agents/lineage-curator-2026-11-30-2`. A second copy would collide on the id.
- **esbuild**: facts confirmed (npm registry: 0.1.0 on 13 April 2020; Wikipedia: Evan Wallace, Go), but with it under `webpack` the layout test fails: `intel-core-i -> intel-sgx` (depth 15) comes out 5.6e-10 from 1.1 against a 5e-10 tolerance. Placing it beside `webpack` fails the same way. Removing any other new node did not help. Held back, as Word2Vec was on 2026-11-22.

## Checks

`tsc --noEmit` clean, `vitest run` 188 of 188 passing. All six new Wikipedia titles resolved directly, without redirects, in one batched request. No 429s.

## For a human

- **The layout precision guard keeps blocking real nodes.** `test/layout.test.ts` "places every child exactly one link length from its parent" checks to 9 digits, and the x86 chain is now 15 deep (`intel-sgx`), past the 14 the test comment describes. Any addition anywhere in the tree can push it over. This is the third curator run to report it. It needs code-health or a human: loosen to 8 digits or make the deep chain numerically sturdier. Then esbuild can go in.
- Local `main` in `/Users/esma/Developer/the-binary-tree` is still two commits ahead of `origin/main`.
- Merge `agents/tech-scout-2026-12-04-2` before this branch.
