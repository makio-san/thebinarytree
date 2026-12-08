branch: agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2
reviewed-head: a75aabf9d85e67d56b710f010e3ae05c7a4b6a7f
verdict: approve

## Original rejection

The only reason was conflicts with main in `frontier.ts`, `operating-systems.ts`, `creators.ts` and `wiki.ts`. The fix merge keeps both sides everywhere (`gpt-2` beside `mistral-ai`, `hopfield-network` rebuilt as a whole node beside `support-vector-machine`, `tizen` and `nix` beside main's Linux desktop nodes). In `src/` the diff against main is additions only, so nothing on main was dropped. The inbox move to `done/` is the usual bookkeeping.

## Checked

- In a throwaway worktree at the tip: `tsc --noEmit` clean, `vitest run` 221 of 221, `npm run build:demo` succeeds. `git merge-tree --write-tree origin/main` is clean against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. All commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.
- Every added Wikipedia title is new; none repeats a title already on main.
- Spot checks against Wikipedia, opened today: Wireshark (Gerald Combs released Ethereal on 14 July 1998, renamed Wireshark in May 2006); Nmap (Gordon Lyon, first released in Phrack in September 1997); GPT-2 (trained on 8 million web pages, staged release ending with the full 1.5 billion parameter model in November 2019). All match.
