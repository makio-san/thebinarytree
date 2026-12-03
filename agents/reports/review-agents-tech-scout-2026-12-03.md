branch: agents/tech-scout-2026-12-03
reviewed-head: 17f8fed6d1891587bcecad376c3a6eaa32fddbc0
verdict: approve

## Checked

- Changes only `agents/inbox/2026-12-03.md` and its report. Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes.
- No entry is already a node on main or queued in another inbox (main, done, tech-scout-2026-12-02, web-reader-2026-12-02 and 2026-12-03). Every entry has a source URL and every proposed parent id exists on main.
- Sources opened: Rocq (rocq-prover.org/about: begun 1984 at INRIA under Coquand and Huet, written in OCaml; first release 1989), CHERI (cl.cam.ac.uk CTSRD page: DARPA support since 2010; CHERIoT 2023), Messaging Layer Security (RFC 9420, July 2023; the six author names in the RFC match the entry, so its "unconfirmed names" flag can be cleared), CompCert (Xavier Leroy, 2005), Samsung Galaxy S (4 June 2010), BrainGate (2004 trial), LoRaWAN (1.0 in January 2015).

## Note for the curator

LoRa is chirp spread spectrum, not frequency hopping; the entry already flags `frequency-hopping` as a loose parent and offers `cellular`.
