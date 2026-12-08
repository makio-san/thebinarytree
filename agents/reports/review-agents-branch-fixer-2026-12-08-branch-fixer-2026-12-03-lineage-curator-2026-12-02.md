branch: agents/branch-fixer-2026-12-08-branch-fixer-2026-12-03-lineage-curator-2026-12-02
reviewed-head: a81b9804f51b2901ad2cb9f948f96e0adac02a5f
verdict: approve

## Original rejection and how it is dealt with

`agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02` was rejected only because it no longer merged into main (`src/data/creators.ts`). The fixer merged origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268 into it (a81b980). `git show --remerge-diff` shows both sides kept: CoffeeScript (main) and ECMAScript 2015 (branch) as siblings under JavaScript, and both blocks of creators. The branch now merges cleanly into origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268.

## New facts in the merge, checked

The merge credits four of the branch's nodes so the creators coverage test passes. Each opened on Wikipedia today:

- `ecmascript-2015`: Allen Wirfs-Brock is listed as editor of the 6th edition in "ECMAScript version history".
- `unity-engine`: "Unity Technologies" infobox founders are David Helgason, Nicholas Francis and Joachim Ante.
- `windows-vista`: "Windows Vista" says co-president Jim Allchin "had overall responsibility for the development and delivery of Windows" and concluded Vista's development.
- `windows-phone`: "Windows Phone" says Joe Belfiore was head of development and the face of the platform from the start until at least 2015.

## Checked and fine

- Type check, 226 of 226 tests and the demo build pass in a throwaway worktree.
- All commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes; only data, inbox and report files changed.
