# Portrait finder, 2026-12-16

Looked up all 1,014 credited names without a picture in 26 batched Wikipedia queries (40 titles each, `pilicense=free`, with descriptions and disambiguation flags), then one Commons query in two batches for the licence and caption of 41 shortlisted files. The first pass got one HTTP 429 (Retry-After 6 seconds) at batch 18; the script stopped, I waited a minute and reran the whole lookup at 8 seconds between requests, honouring Retry-After, with no further 429. 192 names had a free lead image; most were namesakes, companies or redirects to a project (the same ones earlier reports list).

Every picture was opened in the browser pane one at a time, 3 seconds apart, scaled up with a 10 percent grid laid over it, and checked against the article title, its short description, the Commons caption and the person's node in `creators.ts` (ELIZA, Eiffel, Self, Modula-3, Archie, WikiWikiWeb, X Window System, CHERI, Cyc, SHRDLU, Mach, Sendmail, tcpdump, MPI, regular expressions and so on).

Coverage: 548 of 1,537 credited names now have a picture or logo (was 523). 989 remain. The total is higher than last time because the creators table has grown.

Added 25:
- The 10 the 2026-12-09 run checked and left only because of the cap, looked at again: Thomas Bushnell, Ignacio Cirac, Andy Stanford-Clark, Neha Narkhede, Jeff Bezanson, Mari Matsunaga, Leonardo de Moura, Matthias Ettrich, David Baszucki, Arthur Mensch. Their face boxes were remeasured and agree with the earlier ones within a few percent; Matthias Ettrich's centre moved from 47 to 45.
- 15 new: Joseph Weizenbaum, Stephen Cole Kleene, Bertrand Meyer, David Ungar, Luca Cardelli, Alan Emtage, Ward Cunningham, Jim Gettys, Peter G. Neumann, Douglas Lenat, Terry Winograd, Richard Rashid, Eric Allman, Van Jacobson, Jack Dongarra.

Skipped after looking: none of the 25 opened this run.

Free lead image found, right person by title and description, not yet looked at because of the 25 per run cap: Fei-Fei Li, Cynthia Dwork, Andrew Tridgell, Poul-Henning Kamp, Ion Stoica, Jochen Liedtke, Charles Leiserson, Josh Fisher, Louis Monier, Werner Koch, John Hopfield, Rob Malda, Jeremie Miller, Justin Frankel (a 292 pixel video still), Pavel Durov, Robin Li.

Not worth opening: Manuel Blum and Eugene Wong (group photos), Jim Hugunin (120 pixels), and every name that redirects to a company or project.

For a human:
- Face boxes are estimated by eye from screenshots of the thumbnails with a 10 percent grid, good to a few percent.
- Luca Cardelli's file has a generic name (`2026-10-03 Selfie London.jpg`), but its Commons caption is "Luca Cardelli in 2026" and it is the article's lead image.
- Terry Winograd's picture has a skeleton prop beside him and a smaller man behind his left shoulder; the caption names him and his badge reads "Terry". The face box sits on him.
- Peter G. Neumann and Jim Gettys are not tight portraits (at a lectern and standing waist up), so the face is smaller (32 and 28 percent). Douglas Lenat's file is only 200 pixels wide.
- The shared checkout's local `main` was 2 commits ahead of and 48 behind `origin/main` (a UI QA report and a render fix that are not on origin), so `git pull --ff-only` failed. I left it untouched and worked in a separate worktree branched from `origin/main`.
