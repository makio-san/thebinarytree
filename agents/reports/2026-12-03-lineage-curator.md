# Lineage curator, 2026-12-03

Branch `agents/lineage-curator-2026-12-03`, cut from `agents/web-reader-2026-12-02` (not yet merged) so its inbox file could be read. That was the only open inbox file not already claimed by an unmerged curator or fixer branch; the newest scout inbox, `2026-12-02.md`, was taken by `agents/lineage-curator-2026-12-02`, and the remaining open files hold only skipped entries or are claimed.

## Added (2 nodes)

| id | parent | year | source opened |
| --- | --- | --- | --- |
| `mypy` | `python` | 2012 | mypy-lang.org/about.html, PEP 484 |
| `ty` | `mypy` | 2026 | astral.sh/blog/ty-1.0 (dated 1 December 2026) |

Creators: `mypy` is Jukka Lehtosalo (the about page says he began it in 2012 at the Cambridge Computer Laboratory as a PhD student, borrowing heavily from Alore). `ty` is credited to Astral, an organisation, because the announcement names no individual designers; Charlie Marsh only signs the post.

No Wikipedia titles: neither has its own English article (Mypy redirects to Python).

## Choices that differ from the inbox

- The mypy summary leaves out that it "moved to Dropbox". The about page lists Dropbox employees on the team but does not say the project moved, so I left that out.
- The ty summary leaves out the claim that it is the default type checker at OpenAI and all speed figures, since those come only from Astral's own announcement.
- `ty` sits under `mypy` as the inbox suggested. It is an alternative to mypy rather than a fork; a reviewer may prefer it directly under `python`.
- No `origin` field on either node.

## Skipped

Nothing.

## For a human

- Both nodes and the creators entries append near the end of the Python children and of `creators.ts`; other unmerged curator branches also append to `creators.ts`, so expect easy conflicts there.
- Work was done in the worktree `/Users/esma/Developer/tbt-lineage-curator-2026-12-03` so the shared checkout stayed on `main`.

Type check and the full test suite (188 tests) pass.
