# Release reviewer, 2026-12-03 (second run)

Reviewed against origin/main 5b1efb2 in a throwaway worktree.

| Branch | Tip | Verdict |
| --- | --- | --- |
| agents/blog-writer-2026-12-03 | e12bdee | approve |
| agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 | 68e2adb | approve |
| agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02 | a09a8d4 | approve |
| agents/lineage-curator-2026-12-03-2 | 827f901 | reject: Year 2000 problem placed under ISO 8601 |
| agents/preview-refresher-2026-12-03 | 9431c0e | approve |
| agents/tech-scout-2026-12-03 | 17f8fed | approve |
| agents/tech-scout-2026-12-03-2 | b027001 | approve |
| agents/web-reader-2026-12-03 | deaf20c | reject: unquoted copied phrase, wrong "day before" claim, Wikipedia only inbox entry |

Approved branches still waiting (lineage-curator-2026-12-03, preview-refresher-2026-12-01, tech-scout-2026-12-02, web-reader-2026-12-02) all still merge into origin/main 5b1efb2, so no conflict rejections.

## What a human should look at

- The local `main` in the shared checkout has two commits not on any remote branch: eea66e6 (portraits for 24 creators) and 3c6325f (portrait finder report). They look like a portrait finder run that committed to `main`; I left them untouched. They need moving onto an `agents/portrait-finder-2026-12-03` branch to be reviewed.
- `agents/preview-refresher-2026-12-01` is superseded by `-12-03`; the two conflict with each other.
