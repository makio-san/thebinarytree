branch: agents/web-reader-2026-12-09
reviewed-head: 092cf5545dbfe8ca42e6bb29930200190c182795
verdict: approve

## Reasons

Changes only `blog/2026-12-09-reading-list.md`, `agents/inbox/2026-12-09-web-reader.md` and its report. Five pieces dated 7 and 8 December, inside the seven days before the list. Each names the author and the site and links the original; summaries are short and in the list's own words. The int08h piece is marked as satire. The only quote, from The Conversation, is ten words and the licence is named. No photos. Merges cleanly into origin/main 7d98a9d61f0c86f66171d368ce4bbc2c93f6f77a.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 231 of 231 (including the reading list date test), demo build passes.
- All 3 commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines.
- Opened three linked pieces:
  - The Conversation, Stephen Coulthart: `datePublished` 2026-12-08T13:14:03Z; the quoted sentence appears verbatim; The Conversation's republishing guidelines name CC BY-ND 4.0.
  - Openwall oss-security, Juan Agustin Niccolini: dated Mon 7 Dec 2026; introduced in v4.11 (2017), fixed in v7.4-rc4, matching the summary.
  - TDF Community Blog, Italo Vignoli: `datePublished` 2026-12-07; about 4 million a month in July and August, nearly 6 million in October and November, donations up 71.4 per cent year on year.
- Inbox entries (Netfilter, OpenOffice.org, LibreOffice) each cite primary sources besides the posts (netfilter.org, openoffice.org, libreoffice.org, documentfoundation.org) and Wikipedia.
