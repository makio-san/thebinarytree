# Code health, 2026-12-06

Branch to review: `agents/code-health-2026-12-06`, from `origin/main` at `7e5a31b`.

The shared checkout's local `main` was two commits ahead of `origin/main` (`eea66e6` portraits for 24 more creators, `3c6325f` portrait finder report of 2026-12-03), so `git pull --ff-only` refused. I left local `main` untouched and worked in a separate worktree branched from `origin/main`.

## Baseline and result

| Check | Before | After |
| --- | --- | --- |
| `tsc --noEmit` | pass, about 1 s | pass, about 1 s |
| `vitest run` | 212 tests in 13 files pass, about 1 s | 212 pass, about 1 s |
| `npm run build:demo` | pass, under 1 s | pass, under 1 s |
| Demo JS bundle | 1,097.78 kB (331.69 kB gzip) | unchanged |
| Demo CSS | 42.50 kB (8.94 kB gzip) | unchanged |
| `npm audit` | 2 moderate | 2 moderate |

The demo bundle grew from 1,047 kB to 1,098 kB since last week, again from dataset growth.

## Dependency updates applied

- `vite` 8.4.0 to 8.4.1 (the lockfile also moves `postcss` to 8.5.34 and `source-map-js` to 1.3.0). Type check, tests and demo build green. The native `@rolldown/binding-linux-x64-gnu` entry for Cloudflare Pages is still in the lockfile.

## Skipped

- `vitest` 4.1.11 to 4.1.12 (patch). npm 11.4.2 crashes again with `Cannot read properties of null (reading 'edgesOut')`, the third week running. Nothing was changed. This patch closes the two moderate `@vitest/mocker` advisories (GHSA-qxg6-89mg-rqv8, GHSA-xp26-3454-mjgp), which only matter while tests run.
- `three` and `@types/three` 0.185 to 0.187. A 0.x minor bump is breaking and outside `^0.185.1`. Before upgrading, read the r186 and r187 migration notes for shader chunk changes, since `nodes-layer.ts` and `neurites-layer.ts` patch materials with `onBeforeCompile`. Then check node glow, neurite lines, labels and picking on desktop and phone.
- `vitest` 5.1.2 (major). Check the Vitest 5 migration guide and the `@vitest/*` peer set; tests only use `describe`, `it` and `expect`.

## Dead code

`tsc --noUnusedLocals --noUnusedParameters` is clean. Exports used in only one file are the same as last week: hyperbolic math helpers exposed as public API through `export * as hyperbolic`, plus `DragThrow`, `GlideOptions`, `defaultGlideOptions` and `LabelInset`, used in their own files. Nothing removed.

## For a human

- Local `main` in `/Users/esma/Developer/the-binary-tree` has two commits that are not on `origin/main` (see above). Some agent committed straight to `main`; those portraits likely need to go through a branch.
- The vitest 4.1.12 install crash. Upgrading npm itself would probably fix it.
- The demo bundle size, now about 1.1 MB.
