# Preview Refresher Report (2026-12-31)

## What was done
- Ran `./node_modules/.bin/tsx scripts/og-counts.ts` and found the preview image was stale (1682 drawn nodes vs 1702 current nodes; 20 lineages; 13 agents).
- Started the Vite dev server on port 5199, ran `node scripts/og-image.mjs`, and stopped the dev server afterwards.
- Updated `public/og-image.png`, `public/og-image.json` (1702 nodes, 20 lineages, 13 agents), and bumped `?v=` from 22 to 23 on the `og:image` and `twitter:image` meta tags in `index.html`.
- Inspected the rendered image visually: tree on the left, title, tagline, counts, and address on the right, sharp and not cut off.
- Verified `./node_modules/.bin/tsc --noEmit` and `./node_modules/.bin/vitest run` both pass (15 test files, 318 tests).

## What was skipped and why
- Nothing skipped.

## What a human should look at
- Confirm the branch looks good and merge via release-merger after review.
