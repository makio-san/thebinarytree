# Preview refresher, 2026-12-03

## What I did

- `scripts/og-counts.ts` reported 1217 nodes, 20 lineages, 13 agents against 1189 nodes, 20 lineages, 13 agents in the drawn image, so the link preview was stale.
- Started Vite on port 5199, ran `scripts/og-image.mjs`, stopped the server. The new `public/og-image.png` shows the tree on the left and the title, tagline, the three counts and the address on the right, sharp and not cut off.
- `index.html` now points `og:image` and `twitter:image` at `?v=11`.

## What a human should look at

- The local `main` in the shared checkout had two commits that are not on `origin/main` and not on any remote branch: `eea66e6 feat(data): add portraits for 24 more creators.` and `3c6325f docs(agents): report the portrait finder run of 2026-12-03.` They look like a portrait finder run that committed to `main` instead of its own branch. I left them untouched and built this branch from `origin/main`. Someone should move them onto an `agents/portrait-finder-2026-12-03` branch so the reviewer sees them.
- `scripts/agent-live.mjs ... start` warned that the gist could not be updated (HTTP 409).
