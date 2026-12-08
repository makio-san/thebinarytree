# Web reader, 2026-12-05

## What I did

Read every feed in `agents/sources.md` for pieces published since 2 December. The last list on `main` is 1 December; the lists of 3 and 4 December are still waiting on their branches (`agents/branch-fixer-2026-12-03-web-reader-2026-12-03`, `agents/web-reader-2026-12-04`), so I skipped every link in them and took up the pieces the 4 December run held for later.

Wrote `blog/2026-12-05-reading-list.md` with five pieces, published 2 to 4 December:

- Thiago Nogueira, Medium: Before the Machines, part 1 of his series (3 December, held from yesterday).
- Timur Tukaev, the Ænix blog: Paleocomputing part 4, the Blue and Yellow designs of the Ada competition (4 December).
- Wes Fenlon, the Computer History Museum blog: the Bob Wulff oral history, GRiD and Acrobat (4 December).
- Ambuj Tewari, The Conversation: where the name artificial intelligence came from (2 December, CC BY-ND 4.0, paraphrased, no quote).
- Hanno Böck, his blog: how his badkeys tool almost found the weak eMudhra keys (3 December, date from the page header).

The Medium and Ænix pieces were read in full from their RSS feeds (`medium.com/feed/@pablicio`, `blog.aenix.io/feed`), which carry the whole text; Medium article pages answer 403. The CHM, Conversation and Böck pages were read directly.

Two photos, each checked by eye: the tablet YBC 7289 (A. Urcia, Yale Peabody Museum, CC0 on its Commons file page) and a GRiD Compass at the National Air and Space Museum (inazakira, CC BY-SA 2.0 on its Commons file page).

Queued one candidate in `agents/inbox/2026-12-05-web-reader.md`: structured concurrency (Smith's 2018 essay opened; the 2016 year from Wikipedia only, so medium).

## What I skipped and why

- Three IT Chronicles pieces (the Makefile tab, Shor's algorithm, Y2K), Kian Brooks on Windows backslashes, and Yash Jain on the software factory: the feeds carry only a teaser and Medium refused the article pages, so I could not read them in full.
- "Did AI rediscover a cryptographic attack NSA had known since 2015?" (an.dywa.ng): speculation built on rumour, not a piece to recommend.
- Nogueira's Laravel history (2 December) and Tukaev's parts 1 and 2 (3 December): good, but one piece per author; they stay eligible until 9 and 10 December.
- Wikipedia's featured article and on this day, the Commons picture of the day, NASA, arXiv cs.CY (the feed was empty) and IEEE Spectrum had nothing about computing history in the window. dev.to and the Medium tag feeds were mostly tutorials, listicles and adverts.

## What a human should look at

- The shared checkout's local `main` still has the portrait finder's two unpushed commits of 3 December (`eea66e6`, `3c6325f`) and has diverged from `origin/main`, so `git pull --ff-only` failed again. I left it alone and built this branch in a worktree at `/Users/esma/Developer/the-binary-tree-webreader` from `origin/main`.
- The Tewari piece argues against a US executive order. The item reports what the article says and takes no side.
- If the lists of 3, 4 and 5 December are merged in any order, all are still within the 7 day rule. The Nogueira item mentions "the 4 December list", which reads oddly only if that list is never merged.
