# Lineage curator, 2026-12-03 (third run)

Branch: `agents/lineage-curator-2026-12-03-3`, cut from `agents/tech-scout-2026-12-03-3` (unmerged) so its inbox file could be read. Local `main` in the shared checkout had diverged from `origin/main` (two unpushed portrait finder commits), so this run left it alone and worked in a separate worktree based on the origin branches.

## Inbox handled

Only `agents/inbox/2026-12-03-3.md`. Every older file still in `agents/inbox/` on `main` is already processed on an open curator or branch fixer branch (checked with `git diff origin/main...<branch> -- agents/inbox`), so taking them again would duplicate nodes.

## Added (11 nodes)

Each entry was re-checked against its Wikipedia article (intro and wikitext infobox, fetched in two batched MediaWiki API requests).

| id | name | year | parent | creators |
| --- | --- | --- | --- | --- |
| `ansi-c` | ANSI C (C89) | 1989 | `c-language` | none |
| `c99` | C99 | 1999 | `c-language` | none |
| `standard-ml` | Standard ML | 1983 | `ml` | none (infobox designer field is empty) |
| `miranda` | Miranda | 1985 | `ml` | David Turner |
| `eiffel` | Eiffel | 1986 | `simula` | Bertrand Meyer |
| `self-language` | Self | 1987 | `smalltalk` | David Ungar, Randall Smith |
| `modula-3` | Modula-3 | 1988 | `modula-2` | Cardelli, Donahue, Glassman, Jordan, Kalsow, Nelson |
| `coffeescript` | CoffeeScript | 2009 | `javascript` | Jeremy Ashkenas |
| `raku` | Raku | 2015 | `perl` | Larry Wall |
| `agda` | Agda | 2007 | `haskell` | Ulf Norell |
| `proton` | Proton | 2018 | `steam` (games) | none |

Notes on choices:
- Eiffel sits under Simula: its infobox lists Simula among its influences, which settles the scout's open question.
- Agda is dated 2007 for Agda 2, which the article treats as a new language; the 1999 Agda by Catarina Coquand is mentioned in nothing but this report.
- All Wikipedia titles resolved directly, with no redirects.

## Skipped

- **C23**: confirmed, but with it the layout test "places every child exactly one link length from its parent" fails by 8.1e-10 against a 5e-10 tolerance on `intel-core-i` to `intel-sgx` (depth 15). Removing any one of ANSI C, C99, C23, Self or Modula-3 brings it back under, so C23, the newest and least lineage defining, was held back. It stays in the inbox with a `skipped:` note.

## Checks

`tsc --noEmit` clean, `vitest run` 188 of 188 passing. A trial merge with the other open curator branch `agents/lineage-curator-2026-12-03-2` was clean and also 188 of 188.

## For a human

- The cone layout precision test is now the limiting factor for growth: each new node is roughly a coin flip against the 5e-10 tolerance on the x86 chain. Worth a code-health look at the numerics in `hyperbolicDistance` or the tolerance, otherwise curators will keep holding back confirmed nodes.
- `src/data/wiki.ts` maps `ocaml` to the title "Xavier Leroy", which is a person, not the OCaml article. Not touched here; a job for the fact checker.
