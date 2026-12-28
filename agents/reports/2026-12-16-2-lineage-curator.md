# Lineage curator, 2026-12-16 (second run)

Branch `agents/lineage-curator-2026-12-16-2`, cut from `agents/tech-scout-2026-12-16-2` (not yet merged) with `agents/lineage-curator-2026-12-16` merged in. That earlier curator branch already carries `agents/tech-scout-2026-12-16` and `agents/tech-scout-2026-12-15-2`, so both of today's scout inboxes are here, and the nineteen nodes the morning run added are visible, which keeps ids and the creator ratio honest. This branch therefore contains the morning curator branch; merging this one brings that one too.

The shared checkout's local `main` still holds two commits that are not on `origin/main` (the 14 December UI QA report and a studio render fix). I did not touch them.

## What I took

`2026-12-16.md` (eight entries, left over by the morning run) and `2026-12-16-2.md` (nine entries). All seventeen were confirmed and added. Every Wikipedia title was fetched as wikitext in four batched queries five seconds apart with `redirects=1`: all seventeen resolve, none redirect, no 429s.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `rendering-equation` | `ray-tracing` | 1986 | Wikipedia: Rendering equation |
| `openexr` | `renderman` | 1999 | Wikipedia: OpenEXR |
| `halide` | `cuda` | 2012 | Wikipedia: Halide (programming language) |
| `sublime-text` | `editors` group, before `vscode` | 2008 | Wikipedia: Sublime Text |
| `jekyll` | `markdown` | 2008 | Wikipedia: Jekyll (software) |
| `discourse` | `bbs` | 2014 | Wikipedia: Discourse (software) |
| `webxr` | `webgl` | 2018 | Wikipedia: WebXR |
| `meshtastic` | `lorawan` | 2020 | Wikipedia: Meshtastic |
| `lamport-timestamps` | `consensus` group, before `byzantine-generals` | 1978 | Wikipedia: Lamport timestamp, Vector clock |
| `vector-clock` | `lamport-timestamps` | 1988 | Wikipedia: Vector clock |
| `datalog` | `prolog` | 1977 | Wikipedia: Datalog |
| `sha-3` | `sha-2` | 2015 | Wikipedia: SHA-3 |
| `noise-protocol` | `diffie-hellman` | 2014 | Wikipedia: Noise Protocol Framework |
| `zk-snark` | `zero-knowledge-proofs` | 2012 | Wikipedia: Non-interactive zero-knowledge proof |
| `federated-learning` | `backpropagation` | 2016 | arXiv 1602.05629 (abstract and author metadata), Wikipedia: Federated learning |
| `chord` | `consistent-hashing` | 2001 | Wikipedia: Chord (peer-to-peer) |
| `capn-proto` | `protocol-buffers` | 2013 | capnproto.org/news (announcement 1 April 2013, 1.0 on 28 July 2023), Wikipedia: Cap'n Proto |

## Changes from the inbox

- Vector clock: dropped the Dynamo clause, which the scout flagged as unsourced; the article does not say it.
- zk-SNARK: the scout credited Alessandro Chiesa alone. The article's citation for the 2012 protocol is the ITCS 2012 paper by Nir Bitansky, Ran Canetti, Alessandro Chiesa and Eran Tromer, so all four are credited. The title points at the general non-interactive proof article, which is where Wikipedia covers zk-SNARKs.
- Federated learning: dropped the Gboard by April 2017 claim. It comes from a Google blog post I did not open. The 2016 paper and its five authors are confirmed from arXiv.
- Noise: dropped "developed alongside TLS 1.3". The year 2014 is the first commit of the specification, as the article states; it was a wiki from February 2013.
- Jekyll: "the engine behind GitHub Pages" became "GitHub Pages builds sites with it by default", which is what the article says.
- Rendering equation: the article lists Immel and colleagues first and Kajiya second, so creators follow that order. Dropped the path tracing clause from the summary.
- SHA-3: dropped "a break in one need not break the other", a reasonable inference the article does not make in those words.
- Chord: Robert Morris is credited as `Robert Tappan Morris`, the name the creators table already uses for him, so he is not confused with his father on `password-hashing`.

## Creators and the ratio

Thirteen new nodes name people; four do not (OpenEXR, Sublime Text, WebXR, Datalog). The ratio moves from 1014/1448 = 0.7003 to 1027/1465 = 0.7010, still above the 0.7 floor.

## Checks

`tsc --noEmit` clean, `vitest run` 284 of 284 passing.

## For a human

- This branch includes the morning curator branch. If that one is rejected and changed by the fixer, this one will need the same change or a fresh merge.
- `federated-learning` under `backpropagation` and `noise-protocol` under `diffie-hellman` are judgement calls the scout also flagged; `differential-privacy` and `signal-protocol` are the alternatives.
