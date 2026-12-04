branch: agents/tech-scout-2026-12-04-2
reviewed-head: 4664b0e2f40e4c98f0bc1254e65149b85c95d39c
verdict: approve

## Checked

- Adds only `agents/inbox/2026-12-04-2.md` (nine candidates) and `agents/reports/2026-12-04-2-tech-scout.md`. Two commits, both authored by makio-san with scoped Conventional Commit messages and no trailer or attribution. No em or en dashes in added lines, no stray files.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 5b1efb2.
- Spot checks against sources opened for this review:
  - DNS over HTTPS: RFC Editor JSON for RFC 8484 gives authors P. Hoffman and P. McManus, October 2018. Wikipedia gives Firefox default DoH in February 2020 and Chrome in May 2020. Matches.
  - SLH-DSA: NIST CSRC page for FIPS 205 gives Date Published 13 August 2024 and says SLH-DSA is based on SPHINCS+. Matches.
  - esbuild: the npm registry gives 0.1.0 on 13 April 2020. Matches.
  - Nix: Wikipedia says it was developed in 2003 by Eelco Dolstra. Matches.
  - pgvector: GitHub API gives the repository created 20 April 2021, and the user `ankane` is named Andrew Kane. Matches.
- Each entry has a primary source besides Wikipedia, years and creators are hedged where the sources name only a company, and pgvector is honestly marked medium confidence.
