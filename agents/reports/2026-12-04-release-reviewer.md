# Release reviewer, 2026-12-04

Reviewed against origin/main 5b1efb2a9c870b1dac8685a3ec4e42af1d8d4c1f (2026-12-03). Each branch was checked out in a throwaway worktree, with type check, tests and the demo build run on its tip.

## Reviewed

| Branch | Tip | Verdict |
| --- | --- | --- |
| agents/fact-checker-2026-12-04 | 73e4475 | approve |
| agents/lineage-curator-2026-12-04 | 17e2937 | approve |
| agents/tech-scout-2026-12-04 | 459fa48 | approve |
| agents/web-reader-2026-12-04 | 1163089 | approve |

## Approved branches still waiting

All earlier approved branches whose tip is unchanged were tested with `git merge-tree --write-tree origin/main`: blog-writer-2026-12-03, the four branch-fixer-2026-12-03 branches, lineage-curator-2026-12-03 and -3, preview-refresher-2026-12-01 and -12-03, tech-scout-2026-12-02, -12-03, -12-03-2, -12-03-3 and web-reader-2026-12-02. All still merge cleanly, so none was rejected for a conflict.

## For a human

- origin/main has not moved since 2026-12-03 01:33 while about fifteen approved branches wait; the release merger may not be running.
- Local `main` in /Users/esma/Developer/the-binary-tree is two commits ahead of origin/main (portrait finder commits eea66e6 and 3c6325f of 2026-12-03, never pushed through a branch), so `git pull --ff-only` fails for every agent. This run left it untouched. Those commits should be moved to an `agents/portrait-finder-*` branch and local main reset to origin/main.
- Wikimedia and other sites were contacted at one request per five seconds; no 429 was received.
