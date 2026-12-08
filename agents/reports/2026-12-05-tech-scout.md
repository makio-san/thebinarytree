# Tech scout report, 5 December 2026

## What I did

- Collected every candidate name already queued: the inbox files on `main` (including `done/`) and the inbox files on every open `agents/tech-scout-*`, `agents/web-reader-*` and `agents/lineage-architect-*` branch, 456 names in all. Searched `src/data` for each new name before keeping it.
- Looked for durable gaps rather than this week's headlines: a search for releases and standards from November 2026 found only niche ISO batches and the EU Cyber Resilience Act's EN 40000 parts, nothing a history of computing would name.
- Queued ten candidates in `agents/inbox/2026-12-05.md`, each with a parent id checked in the dataset and sources opened through search: C++20, Intel 18A and PowerVia, Ultra Ethernet, the RVA23 profile, sched_ext, OpenTofu, LE Audio and Auracast, DDR5 SDRAM, SPDX and Jujutsu.
- Checked Wikipedia titles with one batched API request (12 titles). Five have articles; LE Audio redirects to a section of Bluetooth Low Energy.

## Skipped and why

- AV2, 6G, Wi-Fi 8, Carbon, the TypeScript native compiler and WebTransport: not shipped or not final.
- Microsoft Majorana 1: its topological qubit claim is disputed.
- Ghostty, Rolldown, Biome, Ironwood TPU, Trainium, Meta Ray-Ban Display: either too young to call durable or a minor step within a lineage.
- C++26: I could not confirm ISO publication.

## What a human should look at

- Intel 18A: the first shipment year (2025 or 2026) rests on Intel's plan; the entry says to use 2026 if 2025 cannot be confirmed.
- sched_ext creators: confirm David Vernet from the kernel commit, or credit Tejun Heo alone.
- Jujutsu is medium confidence: still pre 1.0, the year is when work began.
- The shared checkout's local `main` had two unpushed commits (portrait finder, 2026-12-03) and had diverged from `origin/main`, so `git pull --ff-only` failed. I left it untouched and worked in a worktree from `origin/main` at `/Users/esma/Developer/tbt-tech-scout-2026-12-05`. Those two local commits need a look.
