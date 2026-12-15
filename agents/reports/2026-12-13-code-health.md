# Code health, 2026-12-13

Branch to review: `agents/code-health-2026-12-13`, from `main` at `e730f57` (local `main` matched `origin/main` this week, so `git pull --ff-only` worked).

## Baseline and result

| Check | Before | After |
| --- | --- | --- |
| `tsc --noEmit` | pass, about 1 s | pass, about 1 s |
| `vitest run` | 262 tests in 14 files pass, about 1 s | 262 pass, about 1 s |
| `npm run build:demo` | pass, under 1 s | pass, under 1 s |
| Demo JS bundle | 1,238.78 kB (383.69 kB gzip) | unchanged |
| Demo CSS | 42.50 kB (8.94 kB gzip) | unchanged |
| `npm audit` | 2 moderate | 0 |

The demo bundle grew from 1,098 kB to 1,239 kB since last week, from dataset growth.

Note: before this run the installed `vite` in `node_modules` was 8.4.0 while the lockfile said 8.4.1. The install below brought both to 8.4.2.

## Dependency updates applied

Each was installed alone, then type check, tests and the demo build were run before committing.

- `vite` 8.4.1 to 8.4.2. The lockfile also moves the rolldown packages from 1.3.4 to 1.4.0 and `@oxc-project/types` from 0.160.0 to 0.161.0. The native `@rolldown/binding-linux-x64-gnu` entry for Cloudflare Pages is still in the lockfile.
- `tsx` 4.23.15 to 4.23.16.
- `@types/node` 26.6.11 to 26.6.12.
- `vitest` 4.1.11 to 4.1.12, with `chai` 6.3.0 and `tinyrainbow` 3.2.1 as its dependencies. This closes the two moderate `@vitest/mocker` advisories (GHSA-qxg6-89mg-rqv8, GHSA-xp26-3454-mjgp).

### About the vitest install

A plain `npm install vitest@4.1.12` (and `npm audit fix`) still crashes npm 11.4.2 with `Cannot read properties of null (reading 'edgesOut')`, the fourth week running. The npm log shows it happens while resolving the optional peer `@vitest/browser-playwright`, and the new lockfile shows why: vitest 4.1.12 declares its optional peer `@vitest/browser-webdriverio` as `^4.1.11` rather than an exact version, so npm's resolver reaches for 5.x browser packages. I installed it with `--legacy-peer-deps` and kept it only after checking the diff: every changed lockfile entry is a `vitest` or `@vitest/*` package, `chai` or `tinyrainbow`, no package was added or removed, and the count of peer entries in the lockfile is unchanged. Type check, tests and build are green.

## Skipped

- `three` and `@types/three` 0.185 to 0.187. A 0.x minor bump is breaking and outside `^0.185.1`. Before upgrading, read the r186 and r187 migration notes for shader chunk changes, since `nodes-layer.ts` and `neurites-layer.ts` patch materials with `onBeforeCompile`. Then check node glow, neurite lines, labels and picking on desktop and phone.
- `vitest` 5.1.2 (major). Check the Vitest 5 migration guide and the `@vitest/*` peer set; tests only use `describe`, `it` and `expect`.

## Dead code

`tsc --noUnusedLocals --noUnusedParameters` is clean. Exports used in only one file are the hyperbolic and vector math helpers exposed as public API (`MAX_RADIUS`, `clampToBall`, `geodesicPolyline`, `gyration`, `mobiusSub`, `UNIT_X/Y/Z`, `rotateFromTo`), plus types and options used in their own files (`DragThrow`, `GlideOptions`, `defaultGlideOptions`, `LabelInset`, and demo types in `agents.ts`, `panel.ts`, `search.ts`, `sheet.ts`). Nothing removed.

## For a human

- Upgrading npm itself would likely let a plain `npm install` handle vitest again without `--legacy-peer-deps`.
- The demo bundle is now about 1.24 MB (384 kB gzip) and grows by about 140 kB a week with the dataset. Splitting the dataset into its own chunk, or loading it with a dynamic import, would be worth a look.
