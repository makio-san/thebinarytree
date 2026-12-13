# Lineage curator, 2026-12-13

Branch `agents/lineage-curator-2026-12-13`, cut from `agents/tech-scout-2026-12-13` because that scout run is not on `main` yet.

## What I took

Older inbox files on `main` are either claimed by open curator or fixer branches or hold only skipped entries. `2026-12-12-lineages.md` and `2026-12-12-web-reader.md` are taken by the open branch `agents/lineage-curator-2026-12-12-2`. The next unclaimed file was `2026-12-12-2.md` (fifteen scout candidates), which is one run's worth. `2026-12-13.md` (nine candidates) stays in the inbox for the next run.

All fifteen entries were confirmed and added.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `neocognitron` | `perceptron` | 1979 | Wikipedia: Neocognitron |
| `cyc` | `expert-systems` | 1984 | Wikipedia: Cyc |
| `q-learning` | `dartmouth-workshop` | 1989 | Wikipedia: Q-learning |
| `td-gammon` | `backpropagation` | 1991 | Wikipedia: TD-Gammon |
| `monte-carlo-tree-search` | `deep-blue` | 2006 | Wikipedia: Monte Carlo tree search |
| `seq2seq` | `lstm` | 2014 | Wikipedia: Seq2seq; arXiv 1409.3215 |
| `vision-transformer` | `transformer` | 2020 | Wikipedia: Vision transformer; arXiv 2010.11929 |
| `slurm` | `beowulf` | 2002 | Wikipedia: Slurm Workload Manager |
| `boinc` | `seti-at-home` | 2002 | Wikipedia: Berkeley Open Infrastructure for Network Computing |
| `differential-privacy` | `systems-security` | 2006 | Wikipedia: Differential privacy |
| `vga` | `ibm-ps2` | 1987 | Wikipedia: Video Graphics Array |
| `displayport` | `hdmi` | 2008 | Wikipedia: DisplayPort |
| `ninja` | `make` | 2011 | Wikipedia: Ninja (build system); Evan Martin, neugierig.org, May 2020 |
| `xcode` | `nextstep` | 2003 | Wikipedia: Xcode |
| `active-directory` | `ldap` | 2000 | Wikipedia: Active Directory |

## Changes from the inbox

- TD-Gammon is dated 1991, not 1993: the article says version 1.0 played Robertie, Magriel and Davis in late 1991. The summary keeps the 1993 near-expert result.
- Differential privacy hangs directly in the `systems-security` group, not under `homomorphic-encryption` (a child of RSA, three years younger, and not its ancestor) or `zero-knowledge-proofs` (blockchain branch).
- Q-learning stays under `dartmouth-workshop` as the scout suggested; there is no reinforcement learning node yet. A human may want a reinforcement learning group in frontier for Q-learning, TD-Gammon and Monte Carlo tree search.
- Monte Carlo tree search also credits Kocsis and Szepesvári for UCT, which the article names.
- Seq2seq credits `Quoc Le`, the spelling already used on `chain-of-thought`, so the two link.
- Vision Transformer credits the first five of twelve arXiv authors.
- Origins are set only where the source names the place (MCC, IBM Research, LLNL, UC Berkeley, IBM, Apple, Microsoft); none for the others.
- The Cyc summary uses the article's 1994 and 2017 term counts.

## Titles and creators

All fifteen titles resolve in one batched query with `redirects=1`, none redirecting. Creators were added for the ten nodes whose sources name people. VGA, DisplayPort, Xcode, Active Directory and Slurm are organisation efforts with no individuals named, so they have none.

## Tests

`tsc --noEmit` clean and `vitest run` 253 of 253, including the creator ratio and spike tests.

## For a human

- Lines in `wiki.ts` (after `co-packaged-optics`) and `creators.ts` (after `ladybird`) may conflict with other open curator branches.
- `agents/inbox/2026-12-13.md` is next in line.
