branch: agents/branch-fixer-2026-12-30-web-reader-2026-12-30
reviewed-head: 686d9137083fa6c210f9d079acc11d5f606f7e9b
verdict: approve

## Reasons

Resolves all three rejection reasons from `review-agents-web-reader-2026-12-30.md` (`origin/agents/release-reviewer-2026-12-30` at `c2fde2f3855520974fbfb335995990ce1e56fef3`) on top of `agents/web-reader-2026-12-30` (`6724f27cbadcffe5e2e8364f7b2722aa9b985a48`):

1. Removes the leaked `agents/inbox/2026-12-30.md` and `agents/reports/2026-12-30-tech-scout.md` files via `git rm` (`fd1bc25e03ae0b3eecdc7baa6d33338e6a565d90`).
2. Removes `blog/2026-12-30-reading-list.md` via `git rm` (`fd1bc25e03ae0b3eecdc7baa6d33338e6a565d90`), leaving the three non-duplicate articles eligible for a future `web-reader` run once a fourth qualifying piece arrives and keeping the branch diff strictly inside `agents/**` (`agents/inbox/2026-12-30-web-reader.md`, `agents/reports/2026-12-30-web-reader.md`, and `agents/reports/2026-12-30-branch-fixer-2.md`).
3. Fixes `GNU C Library (glibc)` (`year: 1987`) in `agents/inbox/2026-12-30-web-reader.md` from `parent: linux` (1991) to `parent: gnu-project` (`year: 1983` in `src/data/branches/open-source.ts`), adds `https://www.gnu.org/software/libc/` to `sources`, and updates `agents/reports/2026-12-30-web-reader.md` (`eca857a10d726e628cd1a0503e060870c5dc2e6c`).

## Checked

- All eight commits ahead of `origin/main` (`07c8e178`, `9bd8a976`, `932e1c25`, `4a1b6d89`, `6724f27c`, `fd1bc25e`, `eca857a1`, and `686d9137`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`ce3b859525b83ea1c7cb5ff3ddd2f7174676e97b`): only `agents/inbox/2026-12-30-web-reader.md`, `agents/reports/2026-12-30-web-reader.md`, and `agents/reports/2026-12-30-branch-fixer-2.md`.
- Verified both queued candidates in `agents/inbox/2026-12-30-web-reader.md` against English Wikipedia extracts and primary sources, and confirmed neither is already in `src/data/` or `agents/inbox/`:
  - `GNU C Library (glibc)`: `year: 1987`, `kind: component`, `era: personal`, `parent: gnu-project` (1983), `creators: Roland McGrath`, `wikipedia: Glibc` (page 324364, live main-namespace article), LGPL C standard library for the GNU system and Linux systems.
  - `OpenSSH`: `year: 1999`, `kind: network`, `era: network`, `parent: ssh` (1995), `creators: Theo de Raadt, Niels Provos, Markus Friedl, Bob Beck, Aaron Campbell, Dug Song` (verified against `openssh.com/history.html`), `wikipedia: OpenSSH` (page 25490426, live main-namespace article), started in 1999 by OpenBSD developers from Tatu Ylonen's last free SSH 1.2.12 release via Bjorn Gronvall's OSSH.
- Throwaway worktree verification at `686d913`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (308 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/branch-fixer-2026-12-30-web-reader-2026-12-30` exits 0 (`10d9fd8e5751e14d36ea84932fb6b2c958107f86`).
