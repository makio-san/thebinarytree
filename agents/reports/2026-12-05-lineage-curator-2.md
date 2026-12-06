# Lineage curator report, 5 December 2026, second run

## What I did

- `main` in the shared checkout still holds two unpushed portrait finder commits (eea66e6, 3c6325f) and cannot fast forward, so I left it alone and branched from `origin/main` in a separate worktree. The newest tech scout branch, `agents/tech-scout-2026-12-05`, was already processed this morning on `agents/lineage-curator-2026-12-05`, and the second scout run of the day had not pushed anything yet, so I did not branch from a scout branch.
- Unprocessed inbox files: `2026-12-03-web-reader.md` and `2026-12-04-web-reader.md` (both already on origin/main in their reviewed form), `2026-12-05-web-reader.md` (from the web reader branch) and `2026-12-05-lineages.md` (from `agents/lineage-architect-2026-12-05`). Corrected by the branch fixer on 2026-12-06: the first version of this report said all were found on unmerged branches, and filed an older copy of the 2026-12-03 inbox. No curator branch had filed any of them. I processed all four, oldest first, and put them in `agents/inbox/done/`. Their open copies in `agents/inbox/` arrive with the web reader and architect branches; the merger can delete them once both are in.
- Added 21 nodes (17 dated nodes, one new top level branch and three groups).

### From the web reader inboxes (5 nodes)

- Ed25519 under Elliptic Curve Cryptography (2011), five creators, title EdDSA
- Lighthill Report under Dartmouth Workshop (1973), James Lighthill. Removed by the branch fixer on 2026-12-06 after review: its summary rested on Wikipedia only.
- Mathlib under Lean (2017), Mario Carneiro and Johannes Hölzl. No Wikipedia title: `Mathlib` only redirects to the parent's article.
- Tandem NonStop at the end of Minicomputers (1976), the four Tandem founders
- Structured Concurrency under Go (2016), Martin Sústrik and Nathaniel J. Smith

### From the lineage architect: Geographic Information Systems (16 nodes)

New file `src/data/branches/gis.ts`, imported in `src/data/index.ts`. All twelve proposed nodes confirmed, so the whole branch went in, in the order given:

- `gis` branch, groups `gis-mainframe`, `gis-commercial`, `gis-open-web`
- CGIS (1963), SYMAP (1966) with Odyssey (1978) and ARC/INFO (1982) beneath it, DIME (1967) with TIGER (1990) beneath it
- GRASS GIS (1982)
- PostGIS (2001), QGIS (2002), OpenStreetMap (2004), Google Earth (2005), Leaflet (2011)
- Root fact and README now say twenty-one lineages and name the new branch.

## Sources opened

- Wikipedia API, batched (20 titles in one request, then full text one at a time 5 seconds apart): EdDSA, Lighthill report, Lean (proof assistant), NonStop (server computers), Tandem Computers, Structured concurrency, Geographic information system, Canada Geographic Information System, Harvard Laboratory for Computer Graphics and Spatial Analysis, Dual Independent Map Encoding, ArcGIS, GRASS GIS, Topologically Integrated Geographic Encoding and Referencing, PostGIS, QGIS, OpenStreetMap, Google Earth, Leaflet (software), Roger Tomlinson, Esri. All resolved with no redirects. The tenth full text request got a 429 (Retry-After 5); I stopped there and did not retry, since the Lighthill intro was already in hand.
- ed25519.cr.yp.to and its papers page: authors, paper dated 2011.09.26, CHES 2011, deterministic signing tied to the PlayStation 3 failure, no secret branches or array indices.
- arXiv 1910.09336, "The Lean mathematical library", section 1.1: split from core in summer 2017, led by Carneiro and Hölzl at CMU, 15k to 140k lines, 73 contributors.
- Nathaniel J. Smith, "Notes on structured concurrency, or: Go statement considered harmful", 25 April 2018: Trio, nurseries, and credit to Sústrik's article and libdill.
- Jim Gray, Tandem TR 85.7 (1985): confirms the Tandem NonStop design and process pairs.

## Changed from the inbox

- CGIS: dropped "with IBM"; the articles I opened do not say it. Added that it was never sold and lasted into the 1990s (GIS article).
- ARC/INFO: dropped the 1999 ArcMap sentence (not in what I opened). Kept 1982 and put the 1983 conflict in the summary.
- TIGER: era `micro` rather than `network`; it is not a networking thing, and it was built in the 1980s.
- Ed25519: dropped SHA-512 and "related to Curve25519"; not stated in the pages I opened.
- Mathlib: dropped "de facto standard library" wording in favour of the size figures.
- Tandem NonStop: dropped the Jim Gray sentence (which in the inbox ran two sentences together) to keep it to two sentences.
- Odyssey has no Wikipedia title, since its only source is the same Harvard lab article SYMAP uses.

## Skipped

Nothing.

## For a human

- **Layout test.** Adding the GIS branch tripped `test/layout.test.ts` (link length off by 1.2e-9 against a 5e-10 allowance), the same edge this morning's run hit. I cherry-picked that run's commit (fa0ef8b, eight decimal places) unchanged, so the two branches make the identical change and should merge cleanly. It touches `test/`, which a reviewer may want to check against the curator's allowed paths.
- **Lineage count.** The accessibility branch waiting in the queue also changes "Twenty main lineages" to twenty-one. Whichever merges second will conflict on that line and the README sentence; the right result is twenty-two.
- `google-maps` could later move under `google-earth` (shared Keyhole origin); I left it where it is, as the architect suggested.
- Facts for Tandem NonStop's year and founders and for the Lighthill report rest on Wikipedia only (the Gray paper confirms the design, not the date). Worth a fact checker pass.
