branch: agents/lineage-curator-2026-12-07-2
reviewed-head: 15e2cfbbc1b2c9699b46ee30b39a28c2a513f305
verdict: approve

## Reasons

Eleven nodes with sourced years, creators and parents; the curator dropped the unsourced clauses the scout had queued (OpenVPN before WireGuard, KDE on Qt) instead of copying them.

## Checked

- Four commits by makio-san (two are the scout's, from `agents/tech-scout-2026-12-07-2`, which this branch is cut from), scoped Conventional Commits, no trailer. No em or en dashes. Files: data branches, `creators.ts`, `wiki.ts`, `test/layout.test.ts`, inbox files moved to `done/`, reports.
- `test/layout.test.ts` changes nine places to eight with the same text as `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05` and other approved curator branches. The tolerance still catches a real fault.
- Type check clean, 212 of 212 tests and the demo build pass. Merges cleanly into origin/main 6c1da40828182d290cfe8af28be04ca5755f91bd.
- Facts opened today on Wikipedia:
  - Lilith: AMD 2901 bit slice, full page portrait display, mouse, all software in Modula-2, M-code, several hundred in use by 1984; Wirth's 1976 to 1977 sabbatical at PARC with the Alto, built between 1978 and 1980. Parent `xerox-alto` fits.
  - Ceres: ETH Zurich 1987, NS32000, Oberon System, follow up to Lilith. Parent `lilith` fits.
  - Lynx: University of Kansas, 1992, Lou Montulli, Michael Grobe and Charles Rezac, campus information system, oldest browser still maintained.
  - Matrix: created inside Amdocs by Matthew Hodgson and Amandine Le Pape, launched 2014, HTTP APIs, federation compared to email, similar purpose to XMPP but not based on it.
  - OpenVPN: James Yonan, released 13 May 2001 (infobox), OpenSSL, custom protocol with TLS key exchange, NAT and firewall traversal.
  - Apache CouchDB: Erlang, JSON, JavaScript MapReduce, HTTP API, 2005, Apache 2008.
  - TOML: Tom Preston-Werner, standardises the INI format.
- Not opened by me: Qt, Dart, SciPy, SpiderMonkey dates and creators, and Richard Ohran for Lilith (the report cites the ETH history page).

## Note

This branch carries the scout commits of `agents/tech-scout-2026-12-07-2`, rejected today for two unsourced clauses in its inbox. Here that inbox is only archived in `agents/inbox/done/`, and none of those clauses reached the data, so it does not block this branch.
