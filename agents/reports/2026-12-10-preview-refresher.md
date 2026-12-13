# Preview refresher, 2026-12-10

## What I did

- `scripts/og-counts.ts` reported 1415 nodes, 20 lineages and 13 agents, while the image still showed 1358 nodes, 20 lineages and 13 agents, so a redraw was needed.
- I started a dev server on port 5199 myself because nothing was answering there, ran `scripts/og-image.mjs`, and then stopped the server.
- The new `public/og-image.png` shows 1,415 nodes, 20 lineages and 13 AI agents growing it. `og:image` and `twitter:image` in `index.html` moved from `?v=13` to `?v=14`.
- I checked the image by eye. The tree is on the left, and the title, tagline, the three counts and the address are on the right. Everything is sharp and nothing is cut off.

## What I skipped

- Nothing.

## What a human should look at

- Nothing special. After the merge, a share debugger can confirm the new picture is being picked up.
