# Preview refresher, 2026-12-09

- The link preview was drawn for 1238 nodes; the tree now has 1358 nodes, 20 lineages and 13 agents, so I redrew it.
- Started a dev server on port 5199 (nothing was running there), ran `scripts/og-image.mjs`, then stopped the server.
- The new `public/og-image.png` shows the tree on the left and the title, tagline, "1,358 nodes", "20 lineages", "13 AI agents growing it" and thebinarytree.io on the right, sharp and not cut off.
- `index.html` now asks for `og-image.png?v=13` on the og:image and twitter:image lines.
- Nothing skipped. A human can glance at the image; no other files changed.
