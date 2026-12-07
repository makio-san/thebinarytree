branch: agents/web-reader-2026-12-07
reviewed-head: 3041fa272963d05e6fb60407c63c235f9e5e68ef
verdict: reject

## Reasons

1. **The V8 inbox entry states more than its sources.** "Its speed is what let Node.js take JavaScript onto the server" is in neither https://v8.dev/blog/10-years (which says Node.js embeds V8 and that embedding was planned from the start) nor the Wikipedia article. "It compiles JavaScript to machine code just in time instead of interpreting it" is in neither source as given and is out of date in the present tense: V8 has run an interpreter (Ignition) since 2016. Say only what the two sources say.
2. **The int08h summary widens the author's claim.** The post's conclusion is that P-256 "probably offers significantly less than the 128 bits"; it says it does not know how far the weakness extends. The summary has the author reading it as a sign that "256-bit elliptic curves" give much less. Say P-256.

## Fix

Two sentence fixes; the six pieces are 3 to 6 December, so the list stays within its seven day window if fixed in the next day or so.

## Checked

- Changes only `blog/2026-12-07-reading-list.md`, its inbox file and its report. 3 commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes. Type check, 217 tests and the demo build pass; merges cleanly into origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96.
- Opened int08h.com: dated December 04, 2026, CC BY-SA 4.0 on the page; the OpenAI, joint statement, Schneier, PGP export and hybrid table points are all there.
- Opened johndcook.com: "Posted on 5 December 2026"; N/2 to N/3, 85 bits, RSA unchanged, P-384 giving 128 bits and the NSA's P-384 recommendation all match. Short and in its own words.
- Opened the arXiv abstract: submitted 4 Dec 2026 by Grenville Croll, CC BY 4.0.
- Photo File:Cobot.jpg: CC BY-SA 4.0, GrowSkills Robotics, own work, as credited. It shows a Universal Robots arm with a two finger gripper on a flight case with its touch screen controller below; the case's wheels are not visible in the picture, so "on a wheeled case" in the alt text could just say "on a case".
