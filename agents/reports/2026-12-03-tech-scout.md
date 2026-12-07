# Tech scout report, 2026-12-03

Branch: `agents/tech-scout-2026-12-03`. Output: `agents/inbox/2026-12-03.md`, nine candidates.

## What I did

- Worked in a separate worktree (`/Users/esma/Developer/tbt-tech-scout-2026-12-03`) from an up to date `origin/main` (5b05343), because another agent switched branches in the shared checkout while this run was starting (`git pull` there failed with "Cannot fast-forward to multiple branches").
- Collected every name already queued: all inbox files on `main`, plus the unmerged `tech-scout-2026-12-01-2`, `tech-scout-2026-12-02` and `web-reader-2026-12-02` branches. Then grepped `src/data/branches` for about 200 well known names to find real gaps.
- Searched for news since the last inbox. Nothing late 2026 was durable enough: .NET 11, Blender 5.3, Windows Server 2025 builds and OPNsense are point releases; PCIe 8.0 is still a draft; UFS 5.0 is an incremental JEDEC revision.
- Confirmed facts on Wikipedia (one request at a time, 5 seconds apart, no 429s) and on primary pages: RFC 9420, rocq-prover.org, the Cambridge CHERI page, the Linux Foundation sigstore release, Mozilla Hacks on WASI, the LoRa Alliance about page, Samsung Newsroom, compcert.org.

## Queued

Rocq (Coq), CompCert, CHERI, Messaging Layer Security, Sigstore, WASI, LoRaWAN, Samsung Galaxy S, BrainGate.

## Skipped and why

- IBM and University of Chicago quantum advantage claim (August 2026) and Infleqtion's "30 logical qubits" (September 2026): only secondary sources, and the Infleqtion result is disputed (distance 2 code with post selection). Worth another look once a paper is out.
- Neuralink: a natural child of BrainGate, but I did not open a primary source for the 2024 first human implant. Next run.
- Already in the dataset though I expected gaps: HBM, NFC, Zigbee, Matter, Starlink, eSIM, CXL, UCIe, Lean.
- Already queued elsewhere: Wii, AWS Graviton, mypy, ty and the rest of the open scout branches.
- Jujutsu, Groq, Tenstorrent, Sora: too recent or too company specific to be sure they last.

## What a human should look at

- MLS creators: the RFC gives authors by initial; the full first names in the entry are my expansion and are flagged as unconfirmed.
- LoRaWAN placement under `frequency-hopping` is a judgement call; the entry gives the alternative.
- CompCert depends on Rocq being added first; the entry says to leave it out otherwise.
- The shared checkout at `/Users/esma/Developer/the-binary-tree` was being switched between branches by another agent during this run.
