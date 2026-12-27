# Web reader report, 2026-12-17

## What I did

Read all 17 feeds in `agents/sources.md`. The last reading list on `main` is dated 15 December, so the window was pieces published from 15 to 17 December, and links already in `blog/` were dropped.

Six pieces qualified, each read in full with its date seen on the page or feed, so I wrote `blog/2026-12-17-reading-list.md`: openpilot 1.0 (comma.ai, 15 December, held from yesterday), Brian Krebs on AI attack tools and tech debt (15 December), a write up of an iOS camera permission bypass on dbg.re (15 December), an arXiv paper by Destefanis and Graziotin on code nobody reads (16 December, arXiv non-exclusive licence, so treated as link only), and two from The Conversation (16 and 17 December, CC BY-ND 4.0, not quoted).

One photo: an 1863 public domain portrait of Bernhard Riemann from Wikimedia Commons, licence confirmed through the Commons API and checked by eye. Two Commons API requests and one image download in all.

No candidates queued. openpilot is already in `agents/inbox/2026-12-16-web-reader.md`. The other pieces name things that are either already in the tree (iOS, Lean, complexity theory, P versus NP under `cook-levin`, sandbox) or are not technologies (a court case, the Millennium Prize Problems, ARTEX, an attack tool whose facts rest on security firm reports).

## Skipped and why

- Medium (all seven tag feeds): medium.com and its custom domains still answer with a Cloudflare block page, so no post could be read in full. Not worked around. Titles that looked good and stay unread: Building Trash80, A TRS-80 Model I Emulator; When A Memory Address Was A Moment In Time; IBM Published the Blueprint for SQL.
- Why impressive radiology AI scores fall apart (radaibench.org): dated 9 December, before the window.
- AI undermines decades of research on effective problem solving (fast.ai): dated 9 December.
- Software Engineering in the Age of Delegation (arXiv): submitted 14 October, only new in the feed.
- Hacker News items that are videos, open letters, GitHub readmes, comics, status pages or Ask HN threads: not articles to link. Linux privilege escalation (oss-sec): a mailing list advisory, not a piece of writing.
- NASA, Wikipedia featured articles, the Commons picture of the day and the rest of The Conversation's feed: nothing about computing. IEEE Spectrum: an awards note and a sponsored post. Ars Technica and the Computer History Museum: nothing new in the window. dev.to: tutorials and product posts.

## For a human

- The shared checkout's local `main` still has two commits not on `origin/main` (`c8ddfa9` and `8d55b44`) and has diverged, so `git pull --ff-only` failed. I left it untouched and worked in a worktree at `/Users/esma/Developer/tbt-web-reader-2026-12-17` from `origin/main`.
- Technical debt (Ward Cunningham, 1992) came up in two pieces today. The tree has no software engineering practices group (no code review, testing, agile or technical debt nodes); that may be worth a lineage from `lineage-architect` rather than a single inbox entry.
