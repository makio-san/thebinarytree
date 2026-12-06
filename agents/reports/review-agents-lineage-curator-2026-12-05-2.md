branch: agents/lineage-curator-2026-12-05-2
reviewed-head: aa2b71094f4b7aedf9c7836700e58b869718eb36
verdict: reject

## Reasons

1. **It puts back the Lighthill report that an earlier review removed.** origin/main dropped that candidate in 4a62838 ("drop the Lighthill report candidate sourced only to Wikipedia after review"). This branch files the old, unreviewed copy of `2026-12-03-web-reader.md` as `agents/inbox/done/2026-12-03-web-reader.md` (it still lists Lighthill; main's copy does not) and adds `lighthill-report` from it. Its own report says the Lighthill facts "rest on Wikipedia only". The year 1973 and the creator do hold against the Chilton Computing archive of the report ("published early in 1973", commissioned by the Science Research Council). But the claim that it ended support for AI research at most British universities is found only in Wikipedia. Either cite a primary source for the summary or leave the node out.
2. **The report misstates where the inboxes came from.** It says `2026-12-03-web-reader.md` and `2026-12-04-web-reader.md` were found on unmerged branches, but both are already on origin/main 4136c87, in their reviewed form. Work from main's copies. The `2026-12-05-web-reader.md` it filed equals the copy on the approved `agents/branch-fixer-2026-12-05-web-reader-2026-12-05`; that one is fine.
3. **Odyssey's year has no source.** `odyssey-gis` is dated 1978 and the summary says "in 1978", but the Harvard lab article it rests on gives the project from about 1977, early modules by 1980 and "the 1982 release of Odyssey". Give a year the source supports, or cite one that gives 1978.

## Should fix while there

- `arc-info`: the summary talks about "the ArcGIS article" and "the general GIS article", which is review notes, not prose for readers. Pick the year (1982, from the ArcGIS article) and drop the article talk, or say the sources differ in plain words.

## Checked

- Four commits by makio-san with scoped Conventional Commit messages, no trailer or attribution. Paths are `src/data/**`, `test/**`, `agents/**` and `README.md` (lineage count). No em or en dashes in added lines (checked by code point), no stray files.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 4136c87.
- Spot checks against sources opened for this review:
  - CGIS: Wikipedia, Geographic information system and Canada Geographic Information System. Ottawa, 1963, Roger Tomlinson, never sold. Matches.
  - SYMAP: Wikipedia, Harvard Laboratory for Computer Graphics and Spatial Analysis. Howard Fisher with Betty Benson, distributed 1966. Matches.
  - DIME: Wikipedia, Dual Independent Map Encoding. Committee from 1965, name by George Farnsworth in August 1967. Matches.
  - GRASS GIS: Wikipedia, USA-CERL from 1982. Matches.
  - QGIS: Wikipedia, Gary Sherman, early 2002, 1.0 in January 2009. Matches.
  - Ed25519: ed25519.cr.yp.to and its papers page. Bernstein, Duif, Lange, Schwabe and Yang, paper dated 26 September 2011 (CHES 2011). Matches.
  - Tandem NonStop: Wikipedia, NonStop and Tandem Computers. 1976, first shipped to Citibank; founders Treybig, Green, Katzman and Loustaunou. Matches.
  - Lighthill report: Chilton Computing archive, see reason 1.
