branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-21
reviewed-head: 48128a22cdba180c8a5aae5d298ca88e80da430f
verdict: approve

## Reasons

The previous tip, 477ce5a, was approved and then rejected only because it no longer merged into main (`peripherals.ts`). This branch merges main into it (9cf8cd6) and adds the fixer report. The resolution keeps both sides as whole sibling entries: `ftp` beside main's `project-gutenberg` under ARPANET, the branch's `siri` beside main's `windows-phone` in mobile, main's `oled` beside the branch's `hdmi` in displays. No node was dropped, no id repeats (the data tests pass), and no fact changed in the merge. The conflict reason is dealt with: the tip now merges cleanly into today's main.

## Checked

- Gates: type check, the tests and the demo build pass on the tip in a throwaway worktree, and again on the merge result with origin/main f86c8e8165a804f8b850af2fa267dac52bbb29a4 (`git merge-tree` exits 0); every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes and no secrets, stray files or node_modules in the diff. 235 tests on the tip and on the merge result.
- Whole diff against main read: twelve nodes (SCSI, Serial ATA, FireWire, HDMI, Thunderbolt, FTP, Kerberos, SSH, X Window System, Turing test, ELIZA, Siri), their titles and creators, the curator report and two fixer reports.
- Facts, opened on Wikipedia today:
  - `ftp`: infobox credits Abhay Bhushan for RFC 114, dated 16 April 1971. Matches.
  - `ssh`: designed by Tatu Ylönen in 1995 to replace Telnet, rsh and rlogin; the article's Version 2 section dates the IETF standard to 2006. Matches, creator matches.
  - `siri`: SRI International spin off; the article cites the New York Times of 29 April 2010 for the Apple purchase and gives 14 October 2011 for the iPhone 4S. Year 2011 and April 2010 match. (The article also has a stray "April 2011" sentence; the cited source supports 2010.)
