# Preview refresher report (2026-12-29)

## What was done

- Checked `./node_modules/.bin/tsx scripts/og-counts.ts`: current counts were 1665 nodes, 20 lineages, 13 agents, while `public/og-image.json` had 1657 nodes, 20 lineages, 13 agents.
- Reused the already running dev server on port 5199 and ran `node scripts/og-image.mjs`.
- Updated `public/og-image.png`, `public/og-image.json` (1665 nodes, 20 lineages, 13 agents), and bumped `og:image` and `twitter:image` in `index.html` from `?v=20` to `?v=21`.
- Visually inspected `public/og-image.png`: the tree is on the left, and the title, tagline, three counts, and `thebinarytree.io` are on the right, sharp and not cut off.

## What was skipped

- Did not start or stop a dev server because port 5199 was already answering.

## What a human should look at

- Nothing unusual; the preview image matches the current counts and the diff only touches `public/og-image.png`, `public/og-image.json`, `index.html`, and this report.
