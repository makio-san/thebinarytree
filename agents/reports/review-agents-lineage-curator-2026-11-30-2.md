branch: agents/lineage-curator-2026-11-30-2
reviewed-head: 7f3748ce3b3071922bdf2a2d582a737249d379e3
verdict: approve

## Reasons

Adds 14 nodes (Hopfield network, variational autoencoder, GPT-2, XGBoost, GnuPG, Nmap, Wireshark, Metasploit, ILOVEYOU, Tizen, Nix, FidoNet, FFmpeg, MariaDB), carrying the `agents/tech-scout-2026-11-30-2` commits, approved separately. Boltzmann machine was held back for the layout test and left in the inbox with a note, which is the right call.

## Checked

- Gates: type check, 174 tests and the demo build pass on the tip in a throwaway worktree; it merges cleanly into origin/main bd668fd; every commit is by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer or co-author; no em or en dashes and no secrets in the diff.
- Facts re-verified against English Wikipedia (same two batched requests as the other curator review):
  - Wireshark: author Gerald Combs, released 14 July 1998 as Ethereal, renamed May 2006. Matches.
  - FidoNet: Tom Jennings released the first FidoNet software in June 1984; store and forward between BBSes. Matches.
  - GNU Privacy Guard: author Werner Koch, released 7 September 1999, part of GNU, OpenPGP. Matches.
  - Nmap: Gordon Lyon, first released September 1997 in Phrack. Matches.
  - Tizen: Samsung and the Linux Foundation, MeeGo successor, released 30 April 2012, TVs and watches until 2021. Matches.
  - MariaDB: forked 2009 by original MySQL developers after Oracle bought Sun, to stay GPL. Matches.
  - Metasploit: H. D. Moore, 2003, owned by Rapid7. Matches.
  - Hopfield network: John Hopfield, fully connected recurrent net with an energy function, spin glass link. Matches.

## Notes, not blocking

- GPT-2 (2019) sits under the `llm` group, dated 2020. That follows the existing convention (RLHF, 2017, is already there), but a later cleanup could date the group 2018 or hang GPT-2 off `transformer`.
- Loose parents the curator flagged (Nmap under firewall, Metasploit under buffer overflow, FFmpeg under MPEG-1, XGBoost under the AI group) are acceptable as group placement.
- Merge one data branch at a time: stacked with `agents/lineage-curator-2026-11-30` the layout precision test fails by 8.5e-10, per the curator report.
