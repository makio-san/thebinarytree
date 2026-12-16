# Preview refresher, 15 December 2026

## What I did

- `scripts/og-counts.ts` reported 1,546 nodes, 20 lineages and 13 agents against 1,516, 20 and 13 on the image, so a redraw was due.
- Started Vite on port 5199 from a fresh worktree of `origin/main`, ran `node scripts/og-image.mjs` twice (once cold, once warm) and stopped the server.

## What I skipped and why

- I did not commit the new image. Both renders came out the same and wrong: the right side (logo, title, tagline, the three counts, the address) is fine, but the tree is pushed to the left edge and cut off, and the root's floating info card ("The Binary Tree", "The family tree of computing...") is drawn over the tree, cut off on its left side, next to the selection ring. The 14 December image had the whole tree centred on the left with no card.
- `index.html`, `public/og-image.png` and `public/og-image.json` are unchanged, so the live preview still says 1,516 nodes.

## What a human should look at

- Nothing in `src` outside the data has changed since the last good image: `git log d3ddaaa..origin/main -- src ':(exclude)src/data'` is empty (`0408dbf`, the search ranking fix, is from 7 December and already in `d3ddaaa`, the 14 December redraw). So the shift must come from the larger data set or from the render environment, not from code, and not from the script's fixed 9 second wait (a warm second run gave the same picture). Corrected on 16 December by the branch fixer after review.
- In `scripts/og-image.mjs`, the overlay hides the root card only if its first child reads exactly "The Binary Tree" and it is under 500 px wide. That check no longer matches the card, and the camera framing no longer leaves the right half empty for the overlay. Fix the framing (or hide the card some other way), then rerun this agent.
