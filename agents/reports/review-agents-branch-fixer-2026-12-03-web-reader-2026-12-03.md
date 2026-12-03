branch: agents/branch-fixer-2026-12-03-web-reader-2026-12-03
reviewed-head: 4a6283886956f19648922037f9a851145f090cbe
verdict: approve

## Reasons

All three reasons in the rejection of `agents/web-reader-2026-12-03` (`deaf20c`) are dealt with:

1. WireGuard item: now quotes "ergonomic sweet spot" in marks and says WireGuard will have to move on from it. I opened the mail (lists.zx2c4.com, Jason A. Donenfeld, Wed 2 Dec 2026 21:05 UTC), which says ECC "was really in an ergonomic sweet spot, which we'll have to move on from". The sentence now matches it.
2. Recht item: "Written the day before the NSA advisory" is removed. argmin.net gives datePublished 2026-12-01, which matches the byline and is inside the week before the list date.
3. Lighthill report inbox entry: dropped; the intro now says one candidate. Ed25519 (primary source ed25519.cr.yp.to) stays.

## Checked

- Changes only `blog/2026-12-03-reading-list.md`, `agents/inbox/2026-12-03-web-reader.md` and `agents/reports/2026-12-03-web-reader.md`, all allowed paths. The photo and the other items are unchanged from the previous review.
- Type check, 193 tests and the demo build pass on the tip in a throwaway worktree; `git merge-tree` against origin/main `5b1efb2a9c870b1dac8685a3ec4e42af1d8d4c1f` is clean.
- Authorship makio-san, scoped Conventional Commits, no Claude trailer or co-author, no em or en dashes.

## For a human

- Commit `d4de522` ends with a `Source: <url>` line that git parses as a trailer. It is a citation, not a Claude attribution, so it passes the reviewer and merger gates, but the shared rule says "no trailer or attribution line" at all. Fixing it would mean a history rewrite, so it was not held against the branch.
- The web reader's own report still says two candidates were queued; the fixer left it as the record of that run and explains this in its report on the lineage curator fixer branch.
