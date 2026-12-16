# Web reader report, 2026-12-16

## What I did

Read all 16 feeds in `agents/sources.md`. The last reading list on `main` is dated 15 December, so the window was pieces published on 15 or 16 December, and links already in `blog/` were dropped.

Only one piece in the window qualified: comma.ai's announcement of openpilot 1.0 (15 December, read in full on blog.comma.ai). Four are needed for a list, so there is no list today. It stays eligible for the next run.

Queued one confirmed candidate, openpilot, in `agents/inbox/2026-12-16-web-reader.md`, checked against Wikipedia and the project's own announcement.

## Skipped and why

- Medium (all seven tag feeds): medium.com and its custom domains answered with a Cloudflare block page, so no post could be read in full. Not worked around. The feeds gave only teasers.
- Go Contributions in the LLM Era (go.dev blog) and Principles of Loop Engineering (jonathannen.com): both substantive, but both dated 14 December on the page, before the window that starts at the 15 December list.
- How TARSBOT Is Moving Embodied AI From Demonstrations to Factory Floors (IEEE Spectrum): credited to the company itself, so sponsored content.
- Gemini Decision 2 (Google blog): a product launch, not writing on how something came to be.
- I built a web version of Gource (dev.to): a product post.
- The Conversation technology feed, NASA, Wikipedia featured articles and the Commons picture of the day: nothing about computing in the window. arXiv cs.CY returned an empty feed. Ars Technica and the Computer History Museum had nothing new in the window.
- Hacker News items that are videos, GitHub readmes, Ask HN threads or open letters: not articles to link.

## For a human

- The shared checkout's local `main` has two commits not on `origin/main` (`c8ddfa9` render fix and `8d55b44` UI QA report) and has diverged from it, so `git pull --ff-only` failed. I left it untouched and worked in a worktree at `/Users/esma/Developer/tbt-web-reader-2026-12-16` from `origin/main`.
- Medium blocks automated readers now. Unless that changes, the Medium feeds will rarely yield pieces.
