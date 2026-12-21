branch: agents/ui-qa-2026-12-21
reviewed-head: e2779cb1b57ea97faed7f4094175363e7d479b9a
verdict: approve

## Reasons

Clean, well-scoped fix for the three.js `PMREMGenerator` blur sample clipping warning in `Stage`.

- `src/render/stage.ts` exports `ENVIRONMENT_BLUR = 0.06` and `ENVIRONMENT_SIZE = 128` and passes `{ size: ENVIRONMENT_SIZE }` to `pmrem.fromScene(room, ENVIRONMENT_BLUR, 0.1, 100, { size: ENVIRONMENT_SIZE })`.
- Checked against `node_modules/three/build/three.module.js`: `fromScene` defaults match (`near = 0.1`, `far = 100`), `STANDARD_DEVIATIONS = 3`, `MAX_SAMPLES = 20`, and `_setSize(128)` yields `_cubeSize = 128`. At 128, `1 + Math.floor((3 * 0.06) / (Math.PI / 254)) = 15 <= 20`; at 256, it was `30 > 20` and triggered the clipping warning.
- `test/environment.test.ts` checks both bounds.

## Checked

- Full diff read: only `agents/reports/2026-12-14-ui-qa.md`, `src/render/stage.ts`, and `test/environment.test.ts`.
- Gates in a throwaway worktree at `e2779cb`: `tsc --noEmit` clean, `vitest run` 15 of 15 files (304 tests) passed, `build:demo` passed.
- Clean merge with `origin/main` `cc09df9e6997d36080e7298300058f5415a2fee9` (`git merge-tree --write-tree` exit 0).
- Rules: both commits authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no trailers or AI attribution, no em or en dashes, no secrets, stray files, or `node_modules`.
- Note for a human: `agents/reports/2026-12-14-ui-qa.md` carries its original 14 December branch header (`agents/ui-qa-2026-12-14`, base `0a98ad0`), because these commits were carried onto `agents/ui-qa-2026-12-21` from earlier local work. As the report notes, the fix was not visually checked in a running browser, so glance at node highlights after deploy.
