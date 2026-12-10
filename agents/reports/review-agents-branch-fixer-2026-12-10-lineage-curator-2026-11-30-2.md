branch: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-30-2
reviewed-head: 7206acca3d0d5321125837f27d870a37e66212d6
verdict: approve

## Reasons

The previous tip, a75aabf, was approved and then rejected only because it no longer merged into main (`networks.ts`). Merge 7206acc brings main in again; the conflicts in `networks.ts`, `security.ts` and `creators.ts` are resolved by keeping both sides whole: `fidonet` beside main's `irc` under BBS, `nmap` beside main's `netfilter` under firewalls, the branch's eleven creator lines and main's `gltf`, `dns-over-https` and `pgvector` lines all kept. No fact changed in the merge and the conflict reason is dealt with.

## Checked

- Gates: type check, the tests and the demo build pass on the tip in a throwaway worktree, and again on the merge result with origin/main f86c8e8165a804f8b850af2fa267dac52bbb29a4 (`git merge-tree` exits 0); every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer, co-author or attribution; no em or en dashes and no secrets, stray files or node_modules in the diff. 235 tests on the tip and on the merge result.
- Whole diff against main read: fourteen nodes (Hopfield networks, variational autoencoders, GPT-2, XGBoost, GnuPG, Nmap, Wireshark, Metasploit, ILOVEYOU, Tizen, Nix, FidoNet, FFmpeg, MariaDB), the inbox move and the curator report.
- Facts, opened on Wikipedia today:
  - `nmap`: created by Gordon Lyon, first released in Phrack in September 1997; finds hosts and services by sending packets and analysing replies. Matches.
  - `fidonet`: the History section says Jennings released the first FidoNet software in June 1984; store and forward between BBSes; supported by almost all BBS software. Matches.
  - `iloveyou`: released 4 May 2000, tens of millions of Windows computers, spread through address book email attachments, author Onel de Guzman of the Philippines. Matches.
