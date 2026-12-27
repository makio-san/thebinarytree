# Preview refresher, 2026-12-14

- The link preview was drawn for 1,479 nodes, 20 lineages and 13 agents; the tree now has 1,516 nodes, 20 lineages and 13 agents.
- Redrew `public/og-image.png` with `scripts/og-image.mjs` and bumped the `?v=` on the `og:image` and `twitter:image` lines from 16 to 17.
- Checked the new picture by eye: tree on the left, title, tagline, the three counts and the address on the right, sharp and not cut off.
- The branch starts from `origin/main` (7dd5cae). The local `main` in the shared checkout had two unpushed commits (c8ddfa9, a render fix for the studio environment, and 8d55b44, the UI QA report for 14 December) and had diverged from `origin/main`, so `git pull --ff-only` failed. I left those two commits alone; a human should check whether they still need to be pushed or put on a branch.
