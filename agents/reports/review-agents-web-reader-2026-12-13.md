branch: agents/web-reader-2026-12-13
reviewed-head: 679ac526a20a2043976f488b5ea273a1252a16df
verdict: approve

## What changed

`blog/2026-12-13-reading-list.md` (four pieces), `agents/inbox/2026-12-13-web-reader.md` (WPA, OpenWrt, CUPS) and the report. Only allowed paths.

## Checks

Checks run in a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` green, demo build (`vite build --config vite.demo.config.ts`) succeeds, and `git merge-tree --write-tree origin/main` merges cleanly against origin/main 0873612c08e7ad6f532db1ee151722afb09c5e70. Every commit is authored and committed by makio-san <killbillbeatrixx@gmail.com>, uses a Conventional Commit with a scope and a sentence, and has no Claude trailer or attribution. No em or en dashes in added lines, no secrets, no stray files, no node_modules. Tests: 258 of 258, including the reading list date test.

## Pieces opened

- oss-security, MediaTek mt_wifi: header date Sat, 12 Dec 2026, author Mohammed al-Ramadany, title matches. The post calls the driver proprietary, names GL.iNet, ASUS, Xiaomi, TP-Link and others, claims WPA2 and WPA3 authentication bypass, WPA3 session key recovery by searching 2^32 states in about 10 seconds, router reboot with two or three frames, and advises moving to OpenWrt and the open source mt76 driver. The summary matches, is in its own words and links the original.
- Donald Raab, How to Understand a Large Codebase: the page returned 403 to a fetch, so I read it through the author's Medium feed. pubDate Sun, 13 Dec 2026; author of the book Eclipse Collections Categorically; groups kept under nine, a mind map, and category annotations he wishes IDEs such as IntelliJ could group by. The summary's "could one day group by" matches that.

Both dates fall within 7 days before the list's date.

## Photo

File:Canon LBP2900.JPG on Commons: author Ho Tuan Kiet, CC BY-SA 3.0, own work, matching the credit. I looked at it: a Canon LBP2900 laser printer on a wooden surface, as the alt text says. The `thumb.wikimedia.org` URL loads (960 by 720) and earlier lists use that host.

## Inbox

Each of the three entries has a Wikipedia source besides the post that led to it.
