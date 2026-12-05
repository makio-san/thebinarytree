branch: agents/lineage-architect-2026-12-05
reviewed-head: e5ef27fd87eb47184c760aab6255c5cd58934ea3
verdict: approve

## Checked

- Adds only `agents/inbox/2026-12-05-lineages.md` (a geographic information systems lineage: the branch, three groups and twelve nodes) and `agents/reports/2026-12-05-lineage-architect.md`. Two commits by makio-san with scoped Conventional Commit messages and no trailer or attribution. No em or en dashes in added lines.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 5b1efb2.
- None of the proposed ids (gis, cgis, symap, dime, odyssey-gis, arc-info, grass-gis, tiger-line, postgis, qgis, openstreetmap, google-earth, leaflet) exists in `src/data` on origin/main.
- Spot checks against Wikipedia, opened for this review:
  - Canada Geographic Information System: developed from the early 1960s with IBM, led by Roger Tomlinson, who is credited with coining the term. Matches.
  - PostGIS: Refractions Research released version 0.1 at the end of May 2001 under the GPL. Matches.
  - OpenStreetMap: founded by Steve Coast in 2004, when the Ordnance Survey restricted its data. Matches.
  - Leaflet: author Volodymyr Agafonkin, begun in 2010 at CloudMade, first released 13 May 2011. Matches.
- Conflicts the architect found (ARC/INFO 1982 or 1983, CGIS 1963 versus "early 1960s") are flagged for the curator rather than hidden.
