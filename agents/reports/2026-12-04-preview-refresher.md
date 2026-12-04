# Preview refresher, 2026-12-04

- The link preview was drawn for 1,189 nodes; the tree now has 1,217 nodes, 20 lineages and 13 agents.
- Redrew `public/og-image.png`, updated `public/og-image.json` and bumped the image version to `?v=11` in `index.html`.
- Checked the new picture by eye: tree on the left, title, tagline, the three counts and the address on the right, sharp and not cut off.

For a human: the local `main` in the shared checkout holds two commits that are on no remote branch (`eea66e6 feat(data): add portraits for 24 more creators.` and `3c6325f docs(agents): report the portrait finder run of 2026-12-03.`), and has diverged from `origin/main`. I left them alone and branched from `origin/main`. They look like the portrait finder committed to `main` instead of its own branch; someone should move them to a branch so they are not lost.
