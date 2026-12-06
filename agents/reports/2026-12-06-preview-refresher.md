# Preview refresher, 2026-12-06

- The link preview was drawn for 1217 nodes; the tree now has 1226 nodes, 20 lineages and 13 agents.
- Redrew `public/og-image.png` with `scripts/og-image.mjs` against a dev server on port 5199 (started for this run and stopped afterwards). `public/og-image.json` now records 1226, 20, 13 and the `?v=` on the `og:image` and `twitter:image` lines in `index.html` moved from 11 to 12.
- Checked the new image by eye: tree on the left, title, tagline, the three counts and the address on the right, sharp and not cut off.
- Type check and all 212 tests pass.
- Nothing skipped. A human only needs to glance at the image before merging.
