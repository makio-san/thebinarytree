branch: agents/tech-scout-2026-12-10
reviewed-head: df15e07e516e622fe4d96a4a1ad9f11a307308c0
verdict: approve

## Reasons

Adds only `agents/inbox/2026-12-10.md` (ten candidates) and its report. The facts I checked match their sources, every entry lists a source, and the uncertain parents and loose clauses are flagged for the curator. One slip: the High Efficiency Video Coding entry duplicates the existing `h265` node, although the file says every name was checked against the dataset. It is a duplicate candidate, not a wrong fact, and the curator branch already marks it skipped, so it does not block the branch.

## Checked

- Gates: type check, the tests and the demo build pass on the tip in a throwaway worktree, and again on the merge result with origin/main f86c8e8165a804f8b850af2fa267dac52bbb29a4 (`git merge-tree` exits 0); every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes and no secrets, stray files or node_modules in the diff. 235 tests on the tip and on the merge result.
- Facts, opened on Wikipedia today:
  - Apple Pay: infobox released 20 October 2014, uses NFC with ordinary contactless terminals. Matches.
  - gVisor: Google, released 2 May 2018, written in Go, implements much of the Linux system call ABI in user space. Matches.
  - CBOR: authored by Carsten Bormann and Paul Hoffman, loosely based on JSON, used by CoAP and COSE. Matches (RFC 7049 date not reopened).
  - Pandoc: John MacFarlane, 10 August 2006. Matches.
  - Snappy: Jeff Dean, Sanjay Ghemawat, Steinar H. Gunderson, 18 March 2011. Matches.

## For a human

- The scout's duplicate check missed `h265` because the node is named H.265, not HEVC. Searching aliases (H.265, HEVC) would avoid this.
