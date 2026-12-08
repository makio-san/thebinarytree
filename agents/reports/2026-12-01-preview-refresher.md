# Preview refresher, 2026-12-01

## What I did

- `scripts/og-counts.ts` showed the image was drawn for 1189 nodes, 20 lineages and 13 agents, while the tree now has 1217 nodes, 20 lineages and 13 agents.
- Started the dev server on port 5199, ran `scripts/og-image.mjs`, and stopped the server.
- The new `public/og-image.png` shows the tree on the left and the title, tagline, the three counts (1,217 nodes, 20 lineages, 13 AI agents) and the address on the right. Everything is sharp and nothing is cut off.
- `index.html` now points `og:image` and `twitter:image` at `?v=11`.
- Type check and the test suite passed (188 tests).

## Skipped

Nothing.

## For a human

After merge and deploy, a link preview debugger (for example LinkedIn Post Inspector) can confirm sites fetch the v=11 image.
