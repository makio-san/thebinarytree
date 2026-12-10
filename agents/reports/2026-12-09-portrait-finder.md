# Portrait finder, 2026-12-09

Worked through the 46 names the 2026-12-03 run left with a free lead image but no look yet. One Wikipedia query in two batches of 40 or fewer (`pilicense=free`, 5 seconds apart) and one Commons query for licence and caption, no 429s. Every picture was opened in the browser pane, one at a time with a 3 second pause, and checked against the article title, its short description and the Commons caption. Each name was matched to its node in `creators.ts` (MQTT, OAuth, HTTP/2, Tor, CockroachDB, Julia and so on) so the article is the right person.

Coverage: 515 of 1,211 credited names now have a picture or logo (was 490). 696 remain. The total is higher than last time because the creators table has grown.

Added 25: Tim O'Reilly, Meg Hourihan, Peter Mattis, Yossi Vardi, David Heinemeier Hansson, Dale Dougherty, John Gruber, Peter Zoller, Blaine Cook, Moxie Marlinspike, Reymond Clavel, Kay Sievers, Palmer Luckey, Alan Edelman, Evan Prodromou, Howard Gobioff, Ben Darnell, Viral B. Shah, Robert Shostak, Tomáš Mikolov, Paul Syverson, Isabelle Guyon, François Chollet, Christine Lemmer-Webber, Ben Laurie.

Note: the creators table writes "Tim O’Reilly" with a curly apostrophe, so his key uses it and the title uses the straight one of the article.

Skipped after looking, because the face is a tiny part of a stage or room shot:
- Miguel de Icaza: full length at a lectern.
- Jens Axboe, Stefan Karpinski, Kohsuke Kawaguchi: at a lectern.
- Jim Roskind: wide stage shot.
- Mike Belshe: panel shot, his face only appears on a small screen card.
- Jim Hugunin: the only file is 120 by 160 pixels, too small for the card.

Checked, right person, free licence, left for the next run only because of the 25 per run cap (face box measured, ready to add):
- Thomas Bushnell `[52, 38, 36]`, Ignacio Cirac `[48, 22, 39]` (207 pixels wide), Andy Stanford-Clark `[59, 15, 30]` (face near the top edge), Neha Narkhede `[33, 23, 39]`, Jeff Bezanson `[46, 25, 21]` (standing at a talk), Mari Matsunaga `[49, 29, 41]` (210 pixels wide), Leonardo de Moura `[37, 33, 56]` (microphone across the chin), Matthias Ettrich `[47, 33, 35]`, David Baszucki `[50, 34, 51]`, Arthur Mensch `[50, 15, 23]` (seated on stage).

Not added because the caption does not confirm who is in the picture:
- Eric Migicovsky: the Commons description is only a frame number from TechCrunch SF 2013.
- David Recordon: the Commons file has no description.
- Eugen Rochko: the uncropped original shows "Eugen and Grishka" at FOSDEM, so the crop cannot be confirmed from the caption alone.

For a human:
- Face boxes are estimated by eye from screenshots of the 330 pixel thumbnails, good to a few percent.
- Ben Darnell and Peter Mattis are waist up office portraits, so the face is smaller (26 and 29 percent).
- Kay Sievers's and Howard Gobioff's files have generic names, but their Commons captions name them.
