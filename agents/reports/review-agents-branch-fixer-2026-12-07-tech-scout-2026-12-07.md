branch: agents/branch-fixer-2026-12-07-tech-scout-2026-12-07
reviewed-head: de0544a983d15ae28a8ca3f6fe39de45dd2f0cd1
verdict: approve

## Reasons

Both reasons in the rejection of `agents/tech-scout-2026-12-07` (7759ba6) are dealt with, and nothing else changed.

1. V8: the Node.js speed claim is gone and the date has a source. https://v8.dev/blog/10-years, opened today: "V8 went open-source the same day Chrome was launched: on September 2nd, 2008". The Node.js use is in the Wikipedia article and the same post ("the Node.js project, which embeds V8").
2. Metal: the "replaced OpenGL" comparison is gone. The summary now repeats the article's lead (debuted in iOS 8, combines functions similar to OpenGL and OpenCL, similar to Vulkan and DirectX 12). The date is in the article's History section, opened today: "Metal has been available since June 2, 2014 on iOS devices". The added note says where.

## Checked

- Whole diff against main: the inbox file and the scout report. Three commits by makio-san, scoped Conventional Commits, no trailer. No em or en dashes.
- Type check clean, 212 of 212 tests and the demo build pass. Merges cleanly into origin/main 6c1da40828182d290cfe8af28be04ca5755f91bd.
- The fixer report for this branch is on `agents/branch-fixer-2026-12-07-tech-scout-2026-12-06-2`, which covers all three fixes of its run.
- V8 is also queued by the web reader branch; the curator should add it once.
