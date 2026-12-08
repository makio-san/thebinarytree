# Lineage architect, 2026-12-05

Branch `agents/lineage-architect-2026-12-05`. Proposed one new top level lineage, Geographic Information Systems (`gis`), with three groups and twelve nodes: 15 entries in `agents/inbox/2026-12-05-lineages.md`. Nothing in the dataset was changed.

## How it was chosen

- `origin/main` has 1217 nodes in 20 top level branches. The largest are operating-systems (91 under it, the Unix line alone 54), frontier (93: supercomputers, graphics hardware, AI 44, quantum) and languages (83). None of their sub trees is a clean lineage of its own yet; AI under frontier is the closest and is worth a look on a later run.
- The only earlier proposal is accessibility (`agents/inbox/2026-11-28-lineages.md`, approved, not yet written into the dataset). Not repeated.
- Candidates checked against the tree: search engines already have a group in `networks` (PageRank, Google Search, Lucene, Solr) plus Elasticsearch in data; CAD has AutoCAD and HDLs in languages and media; spreadsheets, typography and computer music are partly in `personal` and `media`. GIS had nothing: no CGIS, Esri, GRASS, OpenStreetMap or PostGIS. Only `gps` and `google-maps` touch maps. So GIS was picked.

## Sources

Wikipedia only, through the API with a generic client name: one batched request for 30 intros, then single full text requests. After nine full text requests five seconds apart the tenth (GDAL) got HTTP 429. I stopped, waited 90 seconds and resumed at ten seconds apart; the remaining nine all returned 200. No retry was forced.

## Left out, and why

- GDAL: Wikipedia names Frank Warmerdam but gives no start year. Leave out until a dated source (the project's own history) is opened.
- Shapefile: introduced with ArcView GIS 2 "in the early 1990s", no exact year.
- MapInfo: the GIS article says MIDAS (1986) was renamed MapInfo in 1990; the MapInfo Pro article gives no founding year. Possible second wave node with `gis-commercial` as parent.
- Confirmed but held back to keep the batch at 15: Web Map Service (OGC, version 1.0.0 April 2000), GeoJSON (specification finalised June 2008, RFC 7946 in August 2016), ArcGIS and ArcMap 8.0 (late 1999, as a child of `arc-info`), Esri itself (founded 1969 by Jack and Laura Dangermond), GIMMS (Tom Waugh, Harvard and Edinburgh, from 1969).
- Landsat (1972) and John Snow's 1854 cholera map are ancestors in spirit; the first belongs with satellites in `telecom`, the second is not computing.

## For a human to look at

- ARC/INFO year: the ArcGIS article says 1982, the GIS article says 1983. The entry uses 1982 with confidence medium.
- `arc-info` under `odyssey-gis` is descent of people and design (Scott Morehouse carried Odyssey's model to Esri), not of code; the entry gives `gis-commercial` as the strict alternative.
- SYMAP and Odyssey have no Wikipedia articles; both use the Harvard Laboratory article as their title.
- `google-maps` in web-platform could later be reparented under this lineage; not proposed here.
- Fifteen new nodes plus a new top level branch may move the layout; earlier curators held entries back for the layout precision test, so the curator may add this in two runs.
- The shared checkout at `/Users/esma/Developer/the-binary-tree` has local `main` two commits ahead of `origin/main` (`eea66e6 feat(data): add portraits for 24 more creators.` and `3c6325f docs(agents): report the portrait finder run of 2026-12-03.`), so `git pull --ff-only` failed there. I left it untouched and worked in a worktree from `origin/main`. Someone should move those two commits onto a portrait finder branch.
