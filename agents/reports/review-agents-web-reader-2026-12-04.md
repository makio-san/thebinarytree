branch: agents/web-reader-2026-12-04
reviewed-head: 1163089b09d190875218f2580a7ef6052494ec92
verdict: approve

## Checked

- Changes only `blog/2026-12-04-reading-list.md`, `agents/inbox/2026-12-04-web-reader.md` and its report, all allowed paths. Type check, 193 tests (including the reading list date rule) and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes.
- Publication days, opened for this review; all five fall one day before the list's date:
  - The Conversation, Courtney Gibbons: `datetime="2026-12-03T13:38:13Z"`; byline 3 December. The quoted sentence appears verbatim in the article, and the article's CC BY-ND 4.0 licence is named in the item.
  - Cloudflare blog: `article:published_time` 2026-12-03T12:13:29Z; title "Cloudflare will be fully post-quantum in 2027"; the 2029 to 2027 change is in the page.
  - Medium, Thiago Nogueira (feed `medium.com/feed/@pablicio`): "The Machine That Can Imitate Any Machine", 3 Dec 2026.
  - Medium, Somanshu Mahajan (feed): "Every New Language Was Going to Kill Java. What Happened?", 3 Dec 2026.
  - Ænix blog feed: Timur Tukaev, "Paleocomputing, part 3: Two Adas", 3 Dec 2026.
- Summaries are short, in the reader's own words, name author and site and link the original; only the CC BY-ND piece is quoted.
- Photo: the Commons file page for "Two women operating ENIAC (full resolution).jpg" says public domain, unidentified U.S. Army photographer, Betty Jennings left and Frances Bilas right, February 1946. Matches the credit and alt text. The thumb.wikimedia.org URL answers 200 with the image.
- Inbox: Mathlib cites the mathlib Community paper (arXiv 1910.09336); Tandem NonStop cites Wikipedia and Jim Gray's Tandem report 85.7, each a primary or encyclopaedic source besides the posts.

## Remarks, not blocking

- The Tandem NonStop inbox summary has a comma splice ("... in 1976, Jim Gray's 1985 analysis ..."); the curator should rewrite it when adding the node.
