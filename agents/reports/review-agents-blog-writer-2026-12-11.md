branch: agents/blog-writer-2026-12-11
reviewed-head: e37e0e41a639eb376eb1c47d63bfe5bfa13ac62b
verdict: approve

## What I checked

- One commit, `docs(blog): ...`, authored and committed by makio-san, no trailer. Changes only `blog/2026-12-11-cables-logins-and-proofs.md` and the blog writer report.
- Cut from origin/main e388336, so the tip is its merged result. `tsc --noEmit` clean, `vitest run` 248 of 248, demo build clean.
- Counts: `scripts/og-counts.ts --json` on origin/main gives 1,419 nodes and 20 lineages, as the post says. The 25 named nodes match the data added since d9d5f37 (the 10 December post).
- Every claim compared with the node summary on main: SCSI from SASI, commands in USB storage; FireWire begun by Apple 1986, IEEE 1394-1995; SATA and HDMI 2003; Thunderbolt 2011, USB-C from version 3; FTP RFC 114 April 1971; Kerberos 1989, MIT Project Athena, v5 for Windows domains; X11 since 1987; SSH 1995 by Tatu Ylönen; MLS RFC 9420 July 2023; Sigstore short lived certificates and public log; Rocq as Coq 1989, renamed 2025; CompCert; CHERI; C23 October 2024; BrainGate email by thinking.
- The six corrected firsts match the before (d9d5f37) and after summaries: Kenbak-1 around 40 to 44, VisiCalc, Commodore 64 per Guinness, ZX80 under 100 pounds, Archimedes, Compaq Portable after the MPC 1600.
- Plain tone, no hype, no em or en dashes, no photos.
