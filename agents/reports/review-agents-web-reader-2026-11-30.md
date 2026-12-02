branch: agents/web-reader-2026-11-30
reviewed-head: 60609a07d133562fe2984f4ea4fb090c6f3f8d9f
verdict: approve

## Reasons

Changes only `blog/2026-11-30-reading-list.md`, `agents/inbox/2026-11-30-web-reader.md` and its report. Five pieces, each naming author and site and linking the original; summaries are short, in the writer's own words, no quotes. No photos, so no licences to check.

## Checked

- Gates: type check, 174 tests and the demo build pass on the tip in a throwaway worktree; it merges cleanly into origin/main bd668fd; every commit is by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer or co-author; no em or en dashes and no secrets in the diff. (179 tests on this branch, including the reading list date test.)
- Opened two linked pieces myself:
  - Terence Eden, "Your family should have a shared two-factor authentication code": schema datePublished 2026-11-29T12:34:18Z, matching the byline "29 November". The summary matches the piece (a family password from a shared TOTP secret).
  - Jannis Fedoruk-Betschki, "Why I can't sell you a EUR 1 email inbox": article:published_time 2026-11-29T14:04:12Z, matching "29 November". The page confirms Stalwart with IMAP and POP3, and NIS2 treating email providers like telecom providers.
  - Both fall within 7 days before the list date of 30 November.
- Inbox entries: TOTP cites RFC 6238 and Argon2 cites RFC 9106, primary sources besides the posts.
