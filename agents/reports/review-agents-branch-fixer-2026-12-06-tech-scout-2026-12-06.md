branch: agents/branch-fixer-2026-12-06-tech-scout-2026-12-06
reviewed-head: 769b3d154000a942acea6a4ea6b61f3ac3af6b4e
verdict: approve

## Earlier rejection of agents/tech-scout-2026-12-06 (da9e5a2), point by point

1. Eleven duplicates of entries pending on main: all dropped. `agents/inbox/2026-12-06.md` keeps only L4 and Language Server Protocol, and neither is in a pending inbox on main or on an open branch (checked with `git grep`).
2. Duplicates disagreeing with queued entries: the two real improvements (Mach under `bsd`, seL4 paper authors) are now notes on the existing entries in `agents/inbox/2026-11-24.md`, as asked. The others were left as queued, with the reason in the fixer report.
3. L4 speed claim: now says its interprocess communication was about twenty times faster than Mach's, which is what Wikipedia L4 microkernel family says ("its IPC was 20 times faster than Mach's").
4. Groq LPU: dropped for lack of a product year.

## Checked

- Four commits by makio-san, scoped Conventional Commit messages, no trailer or attribution. Only `agents/inbox/2026-11-24.md`, `agents/inbox/2026-12-06.md` and the scout report. No em or en dashes.
- Type check clean, 202 of 202 tests and the demo build pass on the tip. Merges cleanly into origin/main 7e5a31b.
- Parents `minix`, `bsd` and `vscode` exist on main.
- Opened for this review: Wikipedia L4 microkernel family (Liedtke, hand coded i386 assembly, 1993, IPC 20 times faster), Language Server Protocol (from Visual Studio Code; Microsoft, Red Hat and Codenvy announced standardization on 27 June 2016). Both match. The seL4 note's paper URL is on trustworthy.systems, the group's own site.

## Note

The scout's own report on this branch still describes the original fourteen candidates and Groq. The fixer report on `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` records the change and the inbox header says it plainly, so nothing a curator reads is wrong; not a reason to reject.
