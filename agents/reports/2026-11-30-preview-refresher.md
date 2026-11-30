# Preview refresher, 2026-11-30

## What I did

- `scripts/og-counts.ts` showed the image was drawn for 1175 nodes, 20 lineages and 13 agents. The tree now has 1189 nodes, 20 lineages and 13 agents.
- Started a dev server on port 5199 (nothing was running there), ran `scripts/og-image.mjs`, then stopped the server.
- Redrew `public/og-image.png` and `public/og-image.json`, and bumped `?v=9` to `?v=10` on the `og:image` and `twitter:image` lines of `index.html`.
- Looked at the new image. The tree is on the left. The title, tagline, the three counts (1,189 nodes, 20 lineages, 13 AI agents growing it) and thebinarytree.io are on the right, sharp and not cut off.

## Skipped

Nothing.

## For a human

Nothing needs attention. After the merge, a link preview debugger can confirm that sites fetch the `?v=10` image.
