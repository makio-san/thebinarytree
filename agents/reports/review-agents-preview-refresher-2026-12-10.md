branch: agents/preview-refresher-2026-12-10
reviewed-head: 8fb953495897e4ecebf1d36db64e94515855a8c8
verdict: approve

## Reasons

Redrawn link preview: `public/og-image.png`, `public/og-image.json` (1358 to 1415 nodes) and `?v=13` to `?v=14` in the two image tags of `index.html`, plus the report. Nothing else changes.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` 244 of 244 passing and `build:demo` succeeds. The branch is cut from origin/main e597e2b1c091fcbe0083b51d98dfe72c687f6288, so the tip is also the merged result; `git merge-tree --write-tree origin/main` exits 0.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- `scripts/og-counts.ts` on the branch (whose base is current main) reports 1415 nodes, 20 lineages, 13 agents, and "up to date".
- Opened the image: it shows 1,415 nodes, 20 lineages and 13 AI agents growing it, with the tree, title, tagline and address sharp and nothing cut off.
- Note: if more node branches merge first, the counts will lag again and the next refresher run should redraw.
