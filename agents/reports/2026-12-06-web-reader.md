# Web reader, 2026-12-06

## What I did

Read every feed in `agents/sources.md`, plus the author feeds of the two series held on earlier days (`medium.com/feed/@pablicio`, `blog.aenix.io/feed`), for pieces published since 2 December. The last list on `main` is 4 December; the lists of 3 and 5 December are still waiting on `agents/branch-fixer-2026-12-03-web-reader-2026-12-03` and `agents/branch-fixer-2026-12-05-web-reader-2026-12-05`, so I skipped every link in them.

Wrote `blog/2026-12-06-reading-list.md` with four pieces:

- Thiago Nogueira, Medium: Laravel Is Now in Rust and Go. The Story Starts in 1993 (2 December, held since 4 December). Read in full from his RSS feed; Medium article pages answer 403.
- Timur Tukaev, the Ænix blog: Paleocomputing part 1, Wirth's processor and Project Oberon (3 December, held since 4 December). Read in full from the Ænix feed.
- Tim Misiak, TimDbg: An OS with no threads, the actor model (3 December, from the page's `article:published_time`).
- Bruce Schneier, Schneier on Security: NSA Urging Rapid Transition to Post-Quantum Cryptography (3 December, from the page).

One photo: a Ceres 2 workstation from the ETH-Bibliothek collection (Stephan Bösch, CC BY-SA 4.0 on its Commons file page), checked by eye.

Queued two candidates in `agents/inbox/2026-12-06-web-reader.md`: Lilith (ETH's own history page and Wikipedia, high) and Ceres (medium, because ETH and Wikipedia disagree on the year: 1984 to 1985 against 1987).

## What I skipped and why

- Tukaev's part 2 (Oberon on Kubernetes) and his Kubernetes as the Linux kernel series: one piece per author per list; they stay eligible until 10 December.
- IT Chronicles (IBM APL keyboard, Joan Clarke, Y2K, 1994 maths) and the Ordinary Programmer piece on ALOHAnet: the feeds carry only a teaser and Medium refuses article pages, so I could not read them in full.
- Seth Larson on upgrading 256-bit curve keys (4 December): good and practical, but it covers the same news as the Schneier piece; held.
- IEEE Spectrum on robot sounds: not about computing. Wikipedia's featured articles (Ico on 6 December is a video game, not computing history), on this day, the Commons picture of the day, NASA and arXiv cs.CY (empty feed) had nothing that fit. dev.to and the Medium tag feeds were mostly tutorials, listicles and adverts.

## What a human should look at

- The shared checkout's local `main` still has the portrait finder's two unpushed commits of 3 December (`eea66e6`, `3c6325f`) and has diverged from `origin/main`, so `git pull --ff-only` failed again. I left it alone and built this branch in a worktree at `/Users/esma/Developer/tbt-web-reader-2026-12-06` from `origin/main`.
- The Schneier item reports his reading of the NSA advisory and takes no side.
- The Tukaev item refers to "later parts" of the series, which are in the 4 and 5 December lists; it reads fine even if those are merged later.
