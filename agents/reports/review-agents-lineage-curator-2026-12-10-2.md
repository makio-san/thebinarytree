branch: agents/lineage-curator-2026-12-10-2
reviewed-head: c4f989280b753ce84953918867e4ffdc41cfa333
verdict: approve

## Reasons

Ten nodes from the second 2026-12-10 scout inbox and the 2026-12-10 web reader inbox: GNU Screen, tmux, DragonFly BSD, illumos, SELinux, GraalVM, the Transputer, HAProxy, FrodoKEM and Dual_EC_DRBG, with titles and creators. The branch is stacked on `agents/tech-scout-2026-12-10-2` (approved in this run), so merging it brings that branch along.

## Checked

- Gates: in a throwaway worktree, `tsc --noEmit` clean, `vitest run` all passing and `build:demo` succeeds on the tip and again on the tip merged with origin/main c38add4b7ca1b0659502a2c20b32e35d57797158. 240 tests.
- Rules: every commit authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes added; no secrets, stray files or node_modules in the diff.
- Parents read from the built tree: gnu-screen under unix, tmux under gnu-screen, dragonfly-bsd under freebsd, illumos under solaris, selinux under linux, graalvm under java, transputer under csp, haproxy under server-frameworks, dual-ec-drbg under ecc, frodokem under post-quantum.
- Facts, opened on Wikipedia today:
  - `tmux`: infobox developer Nicholas Marriott, released 20 November 2007. Matches.
  - `haproxy`: infobox author Willy Tarreau, released 2001-12-16; written in C, used by GitHub, Stack Overflow and Reddit. Matches.
  - `transputer`: Inmos of Bristol; "announced in 1983 and released in 1984"; T414 launched October 1985. Matches 1984.
  - `selinux`: infobox author NSA and Red Hat, released 22 December 2000; separates enforcement from policy. Matches.
  - `gnu-screen`, `dragonfly-bsd`, `illumos`, `graalvm` (19.0 in May 2019): also match.
- Note, not a reject: `frodokem` (2017) sits under `post-quantum` (2024), so a child is older than its parent. Main already has eight such cases (for example search-engines 1998 above archie 1990), and FrodoKEM is a post-quantum scheme, so the parent is honest. The `Carsten Bormann` creator on both gnu-screen and cbor is flagged by the curator for a human; not confirmed either way.
