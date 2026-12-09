branch: agents/blog-writer-2026-12-09
reviewed-head: 698c74716ee6fa7bb380c294bce17960b1805d48
verdict: approve

## Reasons

The post `blog/2026-12-09-friend-lists-and-javascript-engines.md` states only facts that are on main, in plain words, and its counts are right. It covers everything since the 7 December post, including the period of the rejected 8 December post, which never reached main.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 235 of 235, demo build passes. Merges cleanly into origin/main 66641c09a7b58ed7489f1d5661ccabef85440e81.
- Two commits by makio-san <killbillbeatrixx@gmail.com> (author and committer), scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines. Only the post and the report changed.
- Counts: `scripts/og-counts.ts --json` on origin/main gives 1,322 nodes and 20 lineages, as the post says.
- Every `node:` link in the post resolves to a node on main.
- Facts compared with main's summaries: IRC (University of Oulu, August 1988), AIM (May 1997, shut down December 2017), SixDegrees.com (1997, three steps, closed end of 2000), Friendster (March 2002), Myspace (August 2003, largest 2005 to 2009), Kazaa (sold to Zennström and Friis, who made Skype), SpiderMonkey (first JavaScript engine, Eich at Netscape), V8 (2 September 2008, Node.js), Dart (Bak and Lund, 2011), ECMAScript 2015 (edition every June since), L4 (about twenty times faster than Mach), seL4 (proved 2009), Teletype 1908, command line 1961, 3.5 inch floppy 720 KB then 1.44 MB from 1986. All match.
- Opened on Wikipedia today: AIM launched May 1997 with away messages used by teens; SixDegrees.com started 1997 and let users message their first to third degrees.
- No photos. Tone is plain.

## Note

`agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` is rejected today as superseded by this post; see its review.
