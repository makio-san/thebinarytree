branch: agents/tech-scout-2026-12-09-2
reviewed-head: 3500095161fe807de50f7b615fb4d03fdffff13d
verdict: approve

## Reasons

Fourteen sourced candidates, each with a Wikipedia source, year and summary that agree with the articles. Parents are supported or are group nodes, with one exception the scout flags itself: I2P with `parent: tor` and "confidence: medium (Tor is a sibling in spirit rather than an ancestor)". Because the doubt is stated in the entry and the curator (`agents/lineage-curator-2026-12-09-2`, approved today) did not use it, it is not a wrong fact reaching the tree. Future runs should give a group node directly in such a case.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 231 of 231, demo build passes. Merges cleanly into origin/main 66641c09a7b58ed7489f1d5661ccabef85440e81.
- Two commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes; only the inbox and report changed.
- Spot checks on Wikipedia, the same as for the curator branch: Lint (Johnson, Bell Labs, 1978), dpkg (Murdock, January 1994), launchd (Zarzycki, 29 April 2005), YubiKey (RSA Conference, April 2008), I2P (2003, fork of Freenet).
