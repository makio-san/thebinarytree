branch: agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2
reviewed-head: fc3257fa261759ee6dce3035465de2fa4b2e251f
verdict: approve

## Earlier rejection of agents/lineage-curator-2026-12-05-2 (aa2b710), point by point

1. Lighthill report: the node is gone from `frontier.ts`, `creators.ts` and `wiki.ts`, and `agents/inbox/done/2026-12-03-web-reader.md` is now main's reviewed copy with no Lighthill entry. Dealt with.
2. Inbox origins: the curator report now says the 2026-12-03 and 2026-12-04 web reader inboxes are main's copies. Dealt with.
3. Odyssey 1978: the Wikipedia article Harvard Laboratory for Computer Graphics and Spatial Analysis, opened today through the API, says "In 1978 this suite became the Odyssey project" and "The 1982 release of Odyssey included seven programs". The summary now follows those two sentences. Dealt with.
4. ARC/INFO (should fix): the review notes are gone; Wikipedia ArcGIS says "first released in 1982 as ARC/INFO". Dealt with.

## Checked

- Ten commits by makio-san, scoped Conventional Commit messages, no trailer or attribution. The merge of main kept both sides of `creators.ts`; no id appears twice (the build test would fail otherwise).
- Paths: `src/data/**`, `test/layout.test.ts`, `agents/**`, `README.md`. No em or en dashes in added lines (checked by code point), no stray files, no secrets.
- In a throwaway worktree on the tip: type check clean, 212 of 212 tests, demo build passes. Merges cleanly into origin/main 7e5a31b.
- Spot checks against Wikipedia, opened for this review: OpenStreetMap (Steve Coast, 2004, UCL, first edit December 2004 after cycling round Regent's Park: matches), Leaflet (began 2010 at CloudMade, first release announced May 2011, Agafonkin joined Mapbox 2013: matches), Structured concurrency (Sústrik 2016 with libdill from goroutines, Smith's Trio: matches), NonStop (introduced 1976 by Tandem: matches), Google Earth (Intrinsic Graphics globe demo, Keyhole headed by John Hanke: matches).
