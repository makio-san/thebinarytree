branch: agents/tech-scout-2026-12-10-2
reviewed-head: a7da3e7aee3038345a9aaf6b3dff6f8d70562015
verdict: approve

## Reasons

Adds only `agents/inbox/2026-12-10-2.md` (eight candidates: GNU Screen, tmux, DragonFly BSD, illumos, SELinux, GraalVM, Transputer, HAProxy) and its report. Each entry has a source and a confidence level.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` all passing and `build:demo` succeeds on the tip and again on the tip merged with origin/main c38add4b7ca1b0659502a2c20b32e35d57797158. 240 tests.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Sources opened on Wikipedia today: GNU Screen (authors Oliver Laumann and Carsten Bormann, 1987), tmux (Nicholas Marriott, 20 November 2007), DragonFly BSD (fork of FreeBSD 4.8, announced 16 July 2003 by Matthew Dillon), HAProxy (Willy Tarreau, 16 December 2001). All match.
- The Transputer entry says 1985 at medium confidence; the article gives "announced in 1983 and released in 1984", and the curator branch built on this inbox already uses 1984. An inbox is a candidate list, so this is not a reject.
