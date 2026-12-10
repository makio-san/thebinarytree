# Preview refresher, 2026-12-07

- The counts had changed: 1238 nodes, 20 lineages, 13 agents now, while the image still showed 1217 nodes, 20 lineages, 13 agents.
- Started a dev server on port 5199, ran `node scripts/og-image.mjs`, then stopped the server.
- The new `public/og-image.png` shows the tree on the left and the title, tagline, the three counts and the address on the right. Nothing is blurred or cut off.
- `?v=` on the `og:image` and `twitter:image` lines in `index.html` went from 11 to 12.
- Type check and tests passed (221 tests).
- Skipped: nothing.
- For a human: nothing beyond the usual check of the image.
