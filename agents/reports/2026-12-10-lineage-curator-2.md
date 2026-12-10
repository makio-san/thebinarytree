# Lineage curator, 2026-12-10 (second run)

Branch `agents/lineage-curator-2026-12-10-2`, cut from `agents/tech-scout-2026-12-10-2` (not yet merged) so its inbox file is readable. Ten nodes added.

## Which inbox files

Every older open inbox file is already taken by an unmerged curator or branch fixer branch (checked with `git diff origin/main...<branch> -- agents/inbox` on each), or holds only skipped entries. Two files were unclaimed: `2026-12-10-2.md` (eight scout entries) and `2026-12-10-web-reader.md` (two entries). Every candidate id and name was searched in `src/data` on `main` and on every unmerged `agents/*` branch first: no duplicates.

## Added

Facts checked today against the Wikipedia articles (batched API requests), frodokem.org for FrodoKEM, and the NIST SP 800-90A Rev. 1 page as the second source the web reader asked for on Dual_EC_DRBG.

| Node | Parent | Year | Checked |
| --- | --- | --- | --- |
| `gnu-screen` | `unix` | 1987 | infobox: authors Oliver Laumann and Carsten Bormann, released 1987 |
| `tmux` | `gnu-screen` | 2007 | released 20 November 2007, Nicholas Marriott; "includes most features of GNU Screen"; in the OpenBSD base system |
| `dragonfly-bsd` | `freebsd` | 2003 | fork of FreeBSD 4.8 announced 16 July 2003 by Matthew Dillon; 1.0 on 12 July 2004 |
| `illumos` | `solaris` | 2010 | developed since 2010, based on OpenSolaris after Oracle discontinued it |
| `selinux` | `linux` | 2000 | released 22 December 2000; author NSA and Red Hat |
| `graalvm` | `java` | 2019 | GraalVM 19.0 in May 2019; roots in the Maxine VM at Sun Labs, now Oracle Labs |
| `transputer` | `csp` | 1984 | Inmos, Bristol; announced 1983, released 1984; programmed in occam, based on CSP; T414 October 1985 |
| `haproxy` | `server-frameworks` (beside nginx) | 2001 | released 16 December 2001, Willy Tarreau; GitHub, Stack Overflow, Reddit among users |
| `frodokem` | `post-quantum` (beside ML-KEM) | 2017 | NIST round 1 submission 30 November 2017; round 3 alternate, not selected; ISO/IEC 18033-2 Amd 2:2026; BSI recommendation |
| `dual-ec-drbg` | `ecc` | 2006 | SP 800-90A circa June 2006, withdrawn 2014; NYT 2013 report; SP 800-90A Rev. 1 (June 2015) keeps only hash and block cipher mechanisms |

Choices made:

- Transputer takes 1984, not the scout's 1985 (medium confidence): Wikipedia says the first transputers were announced in 1983 and released in 1984. The T414 date (October 1985) stays in the summary.
- GNU Screen takes era `network`, like Unix and its line, rather than the scout's `personal`.
- tmux sits under GNU Screen, as the scout suggested; the article supports the lineage. The scout's "written for OpenBSD's way of doing things" was not in any source opened and was replaced by its inclusion in the OpenBSD base system.
- SELinux: "ships turned on in major distributions" was not confirmed; the summary says many distributions include it.
- FrodoKEM credits the twelve team members listed on frodokem.org, not the scout's subset of six. It has no English Wikipedia article, so no title.
- No creators for illumos, SELinux, GraalVM, the Transputer and Dual_EC_DRBG: the sources name organisations.
- Origins added only where a source says so: `England` for the Transputer (Bristol), `USA` for SELinux (NSA).

## Skipped

Nothing from these two files.

## Checks

`tsc --noEmit` clean and `vitest run` 240 of 240 passing before each commit. All nine Wikipedia titles resolve without redirects or normalization.

## For a human

- `gnu-screen` is credited to `Carsten Bormann`, the same string as on `cbor`. I believe it is the same person, but no source opened today says so; if not, the "what else did they make" link joins two people.
- Many curator and branch fixer branches are still unmerged and all append to the end of `wiki.ts` and `creators.ts`, so later merges may conflict there.
