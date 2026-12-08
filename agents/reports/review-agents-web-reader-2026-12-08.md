branch: agents/web-reader-2026-12-08
reviewed-head: 2a040541bd91e3d48091c9ea16814f520622beb9
verdict: approve

## Checked

- Changes only `agents/inbox/2026-12-08-web-reader.md` and `agents/reports/2026-12-08-web-reader.md`, both on the allowed list. No reading list this run (only two pieces qualified, held for the next list), so there are no bylines or photos to check.
- Both inbox entries have primary sources besides the post, and I opened them:
  - ECDSA: the Johnson, Menezes and Vanstone Certicom paper (cs.miami.edu PDF) says "ECDSA was first proposed in 1992 by Scott Vanstone" in response to NIST's DSA proposal. Matches year and creator.
  - DNSSEC: RFC 2065 on rfc-editor.org is by D. Eastlake 3rd and C. Kaufman, dated January 1997. Matches.
- Neither is in the tree: no `ecdsa` or `dnssec` in `src/data` on main; parents `ecc` and `dns` exist.
- In a throwaway worktree at the tip: `tsc --noEmit` clean, `vitest run` 221 of 221, `npm run build:demo` succeeds. `git merge-tree --write-tree origin/main` is clean against origin/main b8e3b9bc2938ea50f02f5d9b62bda1323da167d2. All commits by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.
