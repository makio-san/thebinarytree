# Lineage curator, 2026-12-09 (second run)

Branch `agents/lineage-curator-2026-12-09-2`, cut from `agents/tech-scout-2026-12-09-2` (not yet merged) so its inbox could be read. That branch already contains all of `main`.

## Which inbox

Every other open inbox file already has a curator branch waiting for review (see the first 2026-12-09 report). Two files had none:

- `2026-12-09-web-reader.md` (web reader, 3 entries). All three added.
- `2026-12-09-2.md` (tech scout, 14 entries). All fourteen added.

The seven leftovers of `2026-12-08-2.md` are still left for the run after `agents/lineage-curator-2026-12-08-2` lands, for the reason the morning report gives.

Every candidate id and name was searched in `src/data` and in the `src/data` diffs of every open agent branch: no duplicates.

## Added (17 nodes)

| Node | Id | Parent | Year | Branch file |
| --- | --- | --- | --- | --- |
| Netfilter | netfilter | firewall | 1998 | security |
| YubiKey | yubikey | two-factor | 2008 | security |
| I2P | i2p | systems-security | 2003 | security |
| CAPTCHA | captcha | systems-security | 2003 | security |
| Lint | lint | compilers-tools | 1978 | tools |
| Autoconf | autoconf | make | 1991 | tools |
| BLAS | blas | fortran-line | 1979 | languages |
| LAPACK | lapack | blas | 1992 | languages |
| Message Passing Interface | mpi | supercomputers | 1994 | frontier |
| Aldus PageMaker | pagemaker | macintosh | 1985 | personal |
| dpkg | dpkg | debian | 1994 | operating-systems |
| launchd | launchd | mac-os-x | 2005 | operating-systems |
| HTTP Cookie | http-cookie | netscape | 1994 | networks |
| Servo | servo-engine | mozilla-firefox | 2012 | networks |
| Flickr | flickr | web-2-0 | 2004 | networks |
| OpenOffice.org | openoffice-org | free-software | 2000 | open-source |
| LibreOffice | libreoffice | openoffice-org | 2010 | open-source |

All seventeen have a Wikipedia title in `wiki.ts`, checked in one batched API request: every title resolved with no redirect. Creators added for nine.

## Sources opened

Wikipedia intros for all seventeen (one batched request), then full wikitext for Netfilter, Lint (software), Basic Linear Algebra Subprograms, LAPACK, Message Passing Interface, Autoconf, Dpkg, Launchd, HTTP cookie, YubiKey, I2P, OpenOffice.org and LibreOffice (a second batched request five seconds later).

## Choices a human may want to look at

- I2P sits directly in the `systems-security` group beside Tor, not under `tor`: the article says it began as a fork of Freenet, and the tree has no Freenet node. The scout flagged the same doubt.
- OpenOffice.org sits in the `free-software` group rather than under `microsoft-word`: it descends from StarOffice, not from Word. No creators for OpenOffice.org or LibreOffice; the record names Sun Microsystems and The Document Foundation, and the creators table names organisations only for joint ventures.
- LAPACK has no creators. The scout offered the Users' Guide authors, which the article does not present as its designers. The 1992 year is the infobox release year.
- BLAS credits the four authors of the 1979 ACM paper by the initials the citation gives (C. L. Lawson, R. J. Hanson, D. Kincaid, F. T. Krogh).
- Autoconf credits David MacKenzie. The Wikipedia body spells him "Mackenzie"; MacKenzie is how the scout and the GNU credits write it. Worth a look.
- Servo uses the id `servo-engine` so it is not mistaken for the servomechanism in the robotics branch.
- PageMaker goes under `macintosh` (the scout's first choice). `laser-printer` would also fit.
- MPI is dated 1994, when version 1.0 came out, though the forum met from 1992. Era `modern` follows the scout and the OpenMP sibling.
- No creators for MPI (the MPI Forum), PageMaker (Aldus), Servo (Mozilla), Flickr (Ludicorp), I2P (pseudonymous), OpenOffice.org and LibreOffice.
- Side table entries sit after `tor` in both `wiki.ts` and `creators.ts`, away from where other open branches append. This branch and `agents/lineage-curator-2026-12-09` both add to several of the same branch files, so whichever merges second may need a small conflict fix.

## Checks

`tsc --noEmit` clean, `vitest run` 231 of 231 passing.
