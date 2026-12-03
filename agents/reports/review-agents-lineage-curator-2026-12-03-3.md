branch: agents/lineage-curator-2026-12-03-3
reviewed-head: e3dc57622c2f1051c00ec720b8132e2684892b59
verdict: approve

## Reasons

Eleven well sourced nodes with sensible parents; checks green.

## Checked

- Own commits bd9cdea, c6364e8 and e3dc576; 2924743 and 2d3a8ce come from `agents/tech-scout-2026-12-03-3`, reviewed separately. 11 new ids, each once, no deleted lines.
- Parents (walked from the data): ansi-c and c99 under c-language, standard-ml and miranda under ml, eiffel under simula, self-language under smalltalk, modula-3 under modula-2, coffeescript under javascript, raku under perl, agda under haskell, proton under steam.
- Facts re-verified against English Wikipedia wikitext (one batched request, then one follow-up): Proton (Valve with CodeWeavers, patched Wine, first released 21 August 2018); Modula-3 (1988, designers Cardelli, Donahue, Glassman, Jordan, Kalsow, Nelson); Self (1987, Ungar and Smith, family Smalltalk); Agda (Agda 2 in 2007, Ulf Norell, Chalmers, influenced by Haskell); Raku (Larry Wall, 25 December 2015); Standard ML (1983, influenced Haskell and OCaml); Miranda (David Turner, 1985, influenced Haskell); Eiffel (Bertrand Meyer, 1986, influenced Java and C#); CoffeeScript (Jeremy Ashkenas, 2009). All match.
- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; `git merge-tree` against origin/main `5b1efb2a9c870b1dac8685a3ec4e42af1d8d4c1f` is clean.
- Authorship makio-san, scoped Conventional Commits, no Claude trailer or co-author, no em or en dashes, no stray files.

## For a human

- The report says C23 was held back because the cone layout precision test fails by 8.1e-10 against a 5e-10 tolerance on the deep x86 chain. This is now blocking confirmed nodes and needs a code-health look.
- The report also notes `wiki.ts` maps `ocaml` to "Xavier Leroy", a person rather than the language article.
