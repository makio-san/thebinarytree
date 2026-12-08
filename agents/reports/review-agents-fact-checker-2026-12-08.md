branch: agents/fact-checker-2026-12-08
reviewed-head: 31e773e81a5ed1418956d3e244998bbabfd7aebb
verdict: approve

## Checked

- In a throwaway worktree at the tip: `tsc --noEmit` clean, `vitest run` 221 of 221, `npm run build:demo` succeeds. `git merge-tree --write-tree origin/main` is clean against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. All commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.
- Changes only `src/data/branches/peripherals.ts`, its report and one line of `audit-log.md`.
- Each of the four corrections re-verified on Wikipedia today:
  - Teletype 1908: "Teleprinter" says the Morkrum Company produced a working teleprinter in 1908 and installed the first commercial teletypewriter system in 1910 (Boston to New York, per the summary).
  - Command line 1961: "Command-line interface" says CTSS, developed in 1961 at MIT, introduced the first true command-line interpreter (1964 was Pouzin's shell for Multics).
  - RAMAC: "History of IBM magnetic disk drives" says the 350 stores 5 million 6-bit characters (3.75 MB) on fifty 24 inch disks. The fact now says 5 million characters and the summary keeps 3.75 MB; consistent.
  - 3.5 inch floppy: "Floppy disk" gives 720 kB double sided first and the 1.44 MB drive first shipping in 1986.
