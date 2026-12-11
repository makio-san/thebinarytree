branch: agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2
reviewed-head: e06d291a9c56a546ddccb71abab9a0ba8c934bf4
verdict: approve

## Reasons

The only reason in the last rejection (`agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` at fc3257f: does not merge into main, `wiki.ts`) is dealt with. Merge commit e06d291 brings in main e597e2b; `git show --remerge-diff` shows only kept-both resolutions in `security.ts` (`ed25519` beside `ecdsa`), `creators.ts` and `wiki.ts` (the branch's block moved after main's new entries). No content changed. The whole diff against main (the GIS lineage plus Ed25519, Mathlib, Tandem NonStop and structured concurrency) was read again.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` 244 of 244 passing and `build:demo` succeeds. The branch is cut from origin/main e597e2b1c091fcbe0083b51d98dfe72c687f6288, so the tip is also the merged result; `git merge-tree --write-tree origin/main` exits 0.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Facts, opened today:
  - `qgis`: Wikipedia, Gary Sherman began Quantum GIS in early 2002, OSGeo incubator in 2007, 1.0 in January 2009. Matches.
  - `leaflet`: Wikipedia, began in 2010 at CloudMade, where Agafonkin worked; first release announced May 2011; he joined Mapbox in 2013. Matches.
  - `ed25519`: the paper at ed25519.cr.yp.to is dated 2011.09.26; the EdDSA article names Bernstein, Duif, Lange, Schwabe and Yang and the PlayStation 3 key leak. Matches.
