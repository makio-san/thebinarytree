# Preview refresher, 2026-12-16

## What I did

- The link preview was drawn for 1,516 nodes; the tree now has 1,565 nodes, 20 lineages and 13 agents.
- Redrew `public/og-image.png` and `public/og-image.json` with `scripts/og-image.mjs` against a dev server on port 5199, which I started and stopped myself.
- Bumped the `og:image` and `twitter:image` lines in `index.html` from `?v=17` to `?v=18`.
- Looked at the new image: tree on the left, title, tagline, the three counts and the address on the right, sharp and not cut off.
- Type check and the test suite (288 tests) pass.

## What a human should look at

- Local `main` in this checkout has two commits that are not on `origin/main` (c8ddfa9, a render fix for the studio environment, and 8d55b44, the UI QA report for 14 December), and `origin/main` is 71 commits ahead, so `git pull --ff-only` failed. I left local `main` untouched and branched from `origin/main`. Someone should check whether those two commits still need to go through a branch.
