branch: agents/preview-refresher-2026-12-04
reviewed-head: 459c69e056c47c6468da38ef09a1261a662b4034
verdict: reject

## Reason

- **Does not merge into main.** The content was approved for this same tip in an earlier review, but `git merge-tree --write-tree origin/main origin/agents/preview-refresher-2026-12-04` now exits non-zero against origin/main 4136c87a4144679728a2d8318d1d917dd60c6048 with a conflict in:
  - `public/og-image.png` (binary, cannot be merged)

  origin/main took `agents/preview-refresher-2026-12-01` (merge 1a528a7), which redrew the same image. The content was not judged again. The branch fixer should merge main into the branch, or, more simply, the preview refresher should redraw the image for the counts now on main, since a later preview replaces this one anyway.
