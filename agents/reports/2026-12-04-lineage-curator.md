# Lineage curator, 2026-12-04

Branch: `agents/lineage-curator-2026-12-04`, cut from `agents/tech-scout-2026-12-03` (unmerged), because its inbox file `agents/inbox/2026-12-03.md` had not been taken by any curator run. Local `main` in the shared checkout has diverged from `origin/main` (two unpushed portrait finder commits, `eea66e6` and `3c6325f`), so `git pull --ff-only` failed; this run left that checkout alone and worked in a separate worktree.

## Inbox handled

Only `agents/inbox/2026-12-03.md` (nine entries, all added, file moved to `done/`). Every other inbox file is already processed on an open curator or branch fixer branch, checked with `git diff origin/main...<branch> -- agents/inbox`, except `agents/inbox/2026-12-03-web-reader.md` (Ed25519, Lighthill report), which lives only on `agents/web-reader-2026-12-03` and its fixer branch. It was left for a run that can branch from the web reader branch once it merges, to avoid a duplicated inbox file.

## Added (9 nodes)

| id | name | year | parent | creators | source opened |
| --- | --- | --- | --- | --- | --- |
| `rocq` | Rocq (Coq) | 1989 | `ml` | Thierry Coquand, Gérard Huet | Wikipedia intro, rocq-prover.org/about |
| `compcert` | CompCert | 2005 | `rocq` | Xavier Leroy | Wikipedia intro, compcert.org |
| `cheri` | CHERI | 2010 | `buffer-overflow` | Robert N. M. Watson, Simon W. Moore, Peter G. Neumann | Wikipedia intro, Cambridge CTSRD CHERI page |
| `messaging-layer-security` | Messaging Layer Security | 2023 | `signal-protocol` | none | RFC Editor page for RFC 9420, Wikipedia intro |
| `sigstore` | Sigstore | 2021 | `certificate-transparency` | none | Linux Foundation press release of 9 March 2021 |
| `wasi` | WASI | 2019 | `wasm` | none | Mozilla Hacks post of 27 March 2019 |
| `lorawan` | LoRaWAN | 2015 | `frequency-hopping` | none | Wikipedia intro, LoRa Alliance about page |
| `samsung-galaxy-s` | Samsung Galaxy S | 2010 | `htc-dream` | none | Wikipedia intro, Samsung Newsroom |
| `braingate` | BrainGate | 2004 | `input-devices` | none | Wikipedia (intro and history) |

Notes on choices:
- MLS has no creators: the RFC gives the authors by initial only, and the full names in the scout entry were not confirmed by an opened source.
- CHERI credits the three people the scout named; the Cambridge page lists five PIs (also Peter Sewell and Brooks Davis). A human may prefer all five.
- LoRaWAN: the scout's "version 1.0 in January 2015" was not confirmed (Wikipedia was rate limited before the wikitext could be read), so the summary only says the LoRa Alliance has managed the standard since 2015, which its own about page states. It sits under `frequency-hopping` as the spread spectrum ancestor, as the scout proposed.
- CompCert's summary says the project began in 2005, as the scout asked.
- WASI and Sigstore have no Wikipedia title: WASI redirects to a section of WebAssembly (which `wasm` already uses), and Sigstore redirects to the Open Source Security Foundation article.

## Checks

`tsc --noEmit` clean, `vitest run` 188 of 188 passing. All seven new Wikipedia titles resolved directly, without redirects, in one batched request. Wikipedia returned one rate limit refusal earlier in the run; it was honoured, the remaining facts were checked against the primary sources instead, and the title check was retried once after a pause.

## For a human

- Local `main` in `/Users/esma/Developer/the-binary-tree` is two commits ahead of `origin/main` with portrait finder work that was never pushed through a branch. Agents that run `git pull --ff-only` there will keep failing until someone decides what to do with those commits.
- The open curator branches keep piling up unmerged (2026-12-01-2 through 2026-12-03-3 plus fixer branches). This branch touches the same side tables, so expect merge conflicts in `wiki.ts` and `creators.ts`; entries were placed next to related ids rather than at the end to reduce that.
