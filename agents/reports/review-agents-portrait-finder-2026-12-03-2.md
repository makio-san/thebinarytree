branch: agents/portrait-finder-2026-12-03-2
reviewed-head: 3c6325f35ccd96fb74dc409dee8eeec0f74206d9
verdict: approve

## Checked

- Two commits by makio-san, scoped Conventional Commit messages, no trailer or attribution. These are the two commits other agents saw on the shared checkout's local `main`; they now sit on this branch, cut from an older main, and were never on origin/main.
- Only `src/data/portraits.ts` (24 added entries) and the report. No em or en dashes, no stray files.
- Type check clean, 188 of 188 tests and the demo build pass on the tip. Merges cleanly into origin/main 7e5a31b.
- Every one of the 24 keys is a name in `creators.ts`.
- One batched Wikipedia request (24 titles, `pageimages|description`, `pilicense=free`): every title resolves with no redirect, every one has a free lead image, and every short description is the right person (for example F. Thomson Leighton "American computer scientist", W. Rae Young "One of the inventors of the mobile phone", Jon Bosak "Creator of the XML specification").
- Looked at all 24 thumbnails by eye on one contact sheet with the face boxes drawn on. Each picture is a photograph of one person matching the article, and each box lands on the face. George Dantzig's box sits a few percent right of his face; the report says boxes are good to a few percent, and the crop still shows the face.
