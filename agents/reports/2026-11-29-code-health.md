# Code health, 2026-11-29

Branch to review: `agents/code-health-2026-11-29`, from `main` at `434bad8`.

## Baseline and result

| Check | Before | After |
| --- | --- | --- |
| `tsc --noEmit` | pass, about 1 s | pass, about 1 s |
| `vitest run` | 170 tests in 13 files pass, about 1 s | 170 pass, about 1 s |
| `npm run build:demo` | pass, under 1 s | pass, under 1 s |
| Demo JS bundle | 1,047.03 kB (311.21 kB gzip) | 1,046.57 kB (311.00 kB gzip) |
| Demo CSS | 42.50 kB (8.94 kB gzip) | unchanged |
| `npm audit` | 2 moderate | 2 moderate |

The demo bundle grew from 934 kB last week to 1,047 kB, mostly from the new lineages in the dataset. It is still over Vite's 800 kB warning. Splitting the dataset or three.js into separate chunks would be a design change, so it is left for a human decision.

## Dependency updates applied

Each one installed on its own, then type check, tests and demo build re-run. All green.

- `@types/node` 26.6.6 to 26.6.11
- `vite` 8.3.8 to 8.4.0 (brings rolldown 1.2.19 to 1.3.4). The lockfile drops `@napi-rs/wasm-runtime`, `@emnapi/*`, `@tybys/wasm-util` and `tslib`, which were only used by rolldown's WebAssembly fallback binding. The native `@rolldown/binding-linux-x64-gnu` entry used by Cloudflare Pages is still there.

## Skipped

- `vitest` 4.1.11 to 4.1.12 (patch). npm 11.4.2 still crashes with `TypeError: Cannot read properties of null (reading 'edgesOut')` in arborist `#loadPeerSet`, as it did on 2026-11-22. This time I also tried removing the `vitest` and `@vitest/*` entries from the lockfile before installing; it crashed the same way. Both attempts were reverted and the tree is back on the committed lockfile. This patch fixes the two open moderate advisories (`@vitest/mocker`, GHSA-qxg6-89mg-rqv8 and GHSA-xp26-3454-mjgp), which only matter while the test runner is running. I did not use `--legacy-peer-deps` or a different npm version. A human could try upgrading npm itself.
- `three` and `@types/three` 0.185 to 0.187. In 0.x a minor bump is a breaking release and `^0.185.1` does not allow it. Before upgrading, read the r186 and r187 migration notes for shader chunk changes, because `nodes-layer.ts` and `neurites-layer.ts` patch materials with `onBeforeCompile` and break silently if a chunk they replace changes. Then check node glow, neurite lines, labels and picking on desktop and phone, and run the full suite.
- `vitest` 5.1.2 (major). Not applied. Check the Vitest 5 migration guide for config changes and the `@vitest/*` peer set; the tests only use `describe`, `it` and `expect`.

## Dead code

Scanned every `export` in `src` for uses elsewhere. Same result as last week: `MAX_RADIUS`, `clampToBall`, `mobiusSub`, `geodesicPolyline`, `gyration`, `UNIT_X/Y/Z` and `rotateFromTo` are public API through `export * as hyperbolic from './math'`, and `DragThrow`, `GlideOptions`, `defaultGlideOptions` and `LabelInset` are used in their own files. Nothing removed.

## For a human

- The vitest 4.1.12 install crash, which keeps two moderate advisories open.
- The demo bundle size, now over 1 MB.
- `GlideOptions`, `LabelInset` and `DragThrow` still appear in public method signatures but are not re-exported from `src/index.ts`.
