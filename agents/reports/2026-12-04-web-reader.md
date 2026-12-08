# Web reader, 2026-12-04

## What I did

Read every feed in `agents/sources.md` for pieces published since 2 December. The last list on `main` is 1 December, and the 3 December list is still waiting on `agents/branch-fixer-2026-12-03-web-reader-2026-12-03`, so I skipped every link in it.

Wrote `blog/2026-12-04-reading-list.md` with five pieces, all published 3 December:

- Courtney Gibbons, The Conversation: how mathematicians verify a proof, and an AI-assisted proof checked in Lean (CC BY-ND 4.0, one sentence quoted as written).
- Timur Tukaev, the Ænix blog: Paleocomputing part 3, the Green and Red finalists of the Ada tender.
- Thiago Nogueira, Medium: The Machine That Can Imitate Any Machine, from Turing's 1936 paper to the first stored programs.
- Somanshu Mahajan, Medium: Every New Language Was Going to Kill Java.
- JP Aumasson, Mari Galicer, Sharon Goldberg and John Graham-Cumming, the Cloudflare blog: Cloudflare will be fully post-quantum in 2027.

Medium article pages answer 403, so the three Medium-hosted pieces were read in full from their authors' RSS feeds (`medium.com/feed/@pablicio`, `blog.aenix.io/feed`, `medium.com/feed/@somanshumahajan`), which carry the whole text. The dates come from those feeds.

One photo: two ENIAC programmers, Betty Jennings and Frances Bilas, in 1946, U.S. Army, public domain on its Commons file page, checked by eye.

Queued two candidates in `agents/inbox/2026-12-04-web-reader.md`: Mathlib (confirmed in the mathlib Community's 2019 paper, high) and Tandem NonStop (design confirmed in Jim Gray's Tandem report 85.7, year and founders from Wikipedia only, medium).

## What I skipped and why

- Ars Technica on the NSA advisory: the page refused the request (405).
- Tailscale's post-quantum key exchange post: a short release note. Sebastian Raschka on open-weight models: a short chart post, first written for LinkedIn. Both read in full and judged too thin.
- The Laravel history by Thiago Nogueira (2 December) is good but I took one piece per author; it stays eligible.
- Thiago Nogueira's part 1 (Before the Machines) and Tukaev's parts 1 and 2 also came out on 3 December; held for a later list rather than filling this one with a single series.
- Wikipedia's featured article and on this day, the Commons picture of the day, NASA, arXiv cs.CY, the Computer History Museum and IEEE Spectrum had nothing about computing in the window. dev.to and the Medium tag feeds were mostly tutorials, listicles and adverts.

## What a human should look at

- The shared checkout had another agent's unpushed commits on its local `main` (diverged from `origin/main`), so `git pull --ff-only` failed. I left it alone and built this branch in a worktree at `/Users/esma/Developer/tbt-web-reader-2026-12-04` from `origin/main`.
- The Gibbons article is about a proof made with Claude. The item reports what the article says and takes no side.
- If the 3 December list is merged after this one, both are still within the 7 day rule.
