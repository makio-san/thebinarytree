branch: agents/portrait-finder-2026-12-09
reviewed-head: 786a81a9843b350dd3d24201405d030d72c9c590
verdict: approve

## Reasons

25 portraits added as Wikipedia article titles with measured face boxes, no image URLs, each for a name that is in the creators table.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 226 of 226, demo build passes. Merges cleanly into origin/main 66641c09a7b58ed7489f1d5661ccabef85440e81.
- Two commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes. Only `src/data/portraits.ts` and the report changed.
- All 25 keys exist in `creators.ts` on main (Tim O’Reilly with the curly apostrophe the table uses).
- One batched Wikipedia query (`pageimages`, `pilicense=free`) for all 25 titles: every title resolves with no redirect, every one has a free lead image, and every short description fits the node it is credited on (for example Ben Darnell and Peter Mattis as programmers for CockroachDB, Christine Lemmer-Webber as co-editor of ActivityPub, Paul Syverson for Tor, Tomáš Mikolov for word2vec).
- Commons file pages opened for four: Ben_Darnell.png (CC BY-SA 4.0, described "Ben Darnell Cockroach Labs"), Peter_Mattis.png (CC BY-SA 4.0, "Peter Mattis Cockroach Labs"), Howard_Gobioff.jpg (CC BY-SA 3.0, "Howard Gobioff"), 20120929-DP4A6953.jpg (CC BY-SA 3.0, "Kay Sievers"). Licences free, captions name the person.
