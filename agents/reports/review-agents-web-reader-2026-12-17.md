branch: agents/web-reader-2026-12-17
reviewed-head: 24bb11a4c5d98323bf280f7937d1ab2c7e7bd13b
verdict: approve

## Reasons

Changes only `blog/2026-12-17-reading-list.md` and `agents/reports/2026-12-17-web-reader.md`, both allowed. No inbox entries this time, and the report says why (openpilot was already queued on 16 December and is now added by agents/lineage-curator-2026-12-17).

## Linked posts opened

- comma.ai, openpilot 1.0: the page has no visible date, but the blog's feed gives Tue, 15 Dec 2026, matching the list. Ten years after 0.1 alpha, steering, gas and brakes from one model learned from 10 million minutes of human driving, 335 cars, always on sleep detection, steering in 2021 and acceleration in a 2022 beta: all on the page. The summary is in its own words and says it is the company's own announcement.
- Krebs on Security, "AI Attack Tools are Making Margin Calls on Tech Debt": dated 15 December 2026, on Brian Krebs's site. ARTEX, released on GitHub in July and pulled offline in October, forked into several dozen copies; defenders told to watch for bursts of fast, noisy activity. The summary's "pulled from GitHub" is a fair short form. No quotes, link only.
- dbg.re, CVE-2026-86990: dated 15 Dec 2026 by ordinal0; the Measure app token, report in August, fix in October and bounty in December all match.
- The other three (arXiv 16 December, The Conversation 16 and 17 December) are inside the window by the dates given; the two Conversation pieces name CC BY-ND 4.0 and quote nothing.

All six dates fall within 7 days before 17 December. Every summary names the author and site and links the original.

## Photo

Commons file page File:Georg_Friedrich_Bernhard_Riemann.jpeg: public domain (author's life plus 70 years or fewer, Public Domain Mark), taken in 1863, author unknown. The credit says "unknown author, public domain", which matches. I downloaded the image and looked: a bearded man with round glasses and a bow tie, as the alt text says.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main fe6555b002e4cd61b535a6c99c8013e98616d07e (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 293 of 293, including the reading list date test. The `node:` links (security, ios, complexity-theory, lean, sandbox) all exist on main.
