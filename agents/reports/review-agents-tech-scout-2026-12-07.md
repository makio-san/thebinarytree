branch: agents/tech-scout-2026-12-07
reviewed-head: 7759ba67e1db64a8b64c28d58639d31dbb95576f
verdict: reject

## Reasons

1. **V8 summary goes beyond its source.** "Its speed made Node.js and server side JavaScript practical" is not in the cited Wikipedia article, which only says V8 is used in Node.js. "Released with Chrome in September 2008" is true but the month is not in the cited source either; add a source that says it (the V8 team's post https://v8.dev/blog/10-years gives 2 September 2008) or drop the month.
2. **Metal summary overstates and adds a comparison from memory.** "It replaced OpenGL on Apple platforms, much as Vulkan and DirectX 12 did elsewhere" is not in the cited article, which says only that Metal combines functions similar to OpenGL and OpenCL and is similar to low-level APIs such as Vulkan and DirectX 12. DirectX 12 did not replace OpenGL anywhere. "June 2014" is also not in the cited article; the article says it debuted in iOS 8.

## Fix

Rewrite the two summaries to say only what an opened source says, and add the source for any date kept. The other eight entries are fine.

## Checked

- Inbox and report only, 2 commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes. Type check, 212 tests and demo build pass in a throwaway worktree; merges cleanly into origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96.
- Opened today on Wikipedia: Archie (1990, Alan Emtage, considered the first Internet search engine), XMPP (Jeremie Miller, jabberd 4 January 1999, RFC 3920 and 3921 in October 2004), Gnutella (Frankel and Pepper, released 14 March, AOL removed it the next day, first decentralized network of its kind), Safari (introduced 7 January 2003, second most used browser after Chrome), Matplotlib (John D. Hunter, modelled on MATLAB). All match.
- Parents exist. Archie (1990) under `search-engines` (1998) is older than its group, as the scout says; the curator should choose.
- V8 is also queued by `agents/web-reader-2026-12-07`; the curator should take it once.
