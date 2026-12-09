branch: agents/lineage-curator-2026-12-09-2
reviewed-head: 962622f5b91f9d55c23f1e2aad4c010fa35f1067
verdict: approve

## Reasons

Seventeen nodes from the second 2026-12-09 scout inbox and the 2026-12-09 web reader inbox, each with a sourced year and a parent the source supports or a group node. The scout's one doubtful parent (I2P under `tor`, marked medium confidence by the scout itself) was not used: I2P sits in the systems security group beside Tor, since it began as a fork of Freenet.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 231 of 231, demo build passes. Merges cleanly into origin/main 66641c09a7b58ed7489f1d5661ccabef85440e81.
- All eight commits (including the two of `agents/tech-scout-2026-12-09-2`) authored and committed by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines. Only data, inbox and report files changed.
- Facts re-verified today on Wikipedia (infobox and body): Lint by Stephen C. Johnson at Bell Labs, 1978; launchd by Dave Zarzycki, released 29 April 2005 with Tiger, replacing BSD init and SystemStarter; dpkg by Ian Murdock in January 1994 as a shell script; Netfilter started by Rusty Russell in 1998 after his ipchains, released in Linux 2.3.15 on 26 August 1999; HTTP cookie idea by Lou Montulli in June 1994; YubiKey by Yubico of Stockholm, founded by Stina and Jakob Ehrensvärd, first shown at the RSA Conference in April 2008; I2P started 2003 as a fork of Freenet; CAPTCHA named in 2003 by von Ahn, Blum, Hopper and Langford, distorted text tests from 1997; Servo began at Mozilla in 2012, parts went into Gecko through Quantum, now at Linux Foundation Europe; LAPACK relies on BLAS and succeeded LINPACK and EISPACK; Autoconf writes the configure script that generates the makefile.
- Parents: Netfilter under firewall, YubiKey under two-factor, dpkg under Debian, launchd under Mac OS X, the cookie under Netscape, PageMaker under Macintosh, LAPACK under BLAS, BLAS under the Fortran line, Autoconf under make, Servo under Firefox (as KaiOS already is, a Mozilla engine), Flickr under Web 2.0, LibreOffice under OpenOffice.org. Lint, MPI, CAPTCHA, I2P and OpenOffice.org sit in group nodes. All reasonable.
- New ids do not collide with main (the test suite checks this).
