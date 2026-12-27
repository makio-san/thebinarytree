# Branch fixer, 2026-12-10

`origin/main` is `f86c8e8`. I worked in separate worktrees (`/Users/esma/Developer/tbt-bf-2026-12-10-a`, `-b`, `-c`), branched from origin, and did not touch the shared checkout. Ten rejected branches were eligible; the run cap is three. All ten were rejected only for a merge conflict with `main`, so none counts as a try. I took the three carrying the oldest curator work, since they have waited longest.

## Fixed

Each one: `git merge --no-commit origin/main`, every conflict was two sides adding sibling entries, both kept, no node id repeats, then `tsc --noEmit` clean, `vitest run` 235 of 235, and `git merge-tree` with `origin/main` clean. No facts were changed, so no new sources were needed.

### agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21 (`477ce5a`), on `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-21`

- Review: does not merge into main, `peripherals.ts`. Against today's main `networks.ts` conflicted too.
- Merge `9cf8cd6`: `ftp` kept beside main's `project-gutenberg` under ARPANET; main's `oled` kept beside the branch's `hdmi` in display, in year order.

### agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2 (`a75aabf`), on `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-30-2`

- Review: does not merge into main, `networks.ts`. Against today's main `security.ts` and `creators.ts` conflicted too.
- Merge `7206acc`: `fidonet` beside main's `irc` under BBS; `nmap` beside main's `netfilter` under firewalls; the branch's eleven creator lines and main's three (`gltf`, `dns-over-https`, `pgvector`) all kept.

### agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2 (`9b482e1`), on `agents/branch-fixer-2026-12-10-lineage-curator-2026-12-01-2`

- Review: does not merge into main, `frontier.ts` and `operating-systems.ts`. Against today's main `security.ts` conflicted too.
- Merge `f44d75e`: `gpt-4` (with its child `gpt-5`) beside main's `dall-e` under GPT-3; `flashattention` beside main's `bert`; main's `arch-linux` before the branch's `rust-for-linux`; `ml-dsa` beside main's `slh-dsa` after ML-KEM (git had interleaved the two entries, I rebuilt them as two whole entries); main's `yubikey` before the branch's `totp` under two-factor.

## Left

- Run cap of three reached. Still rejected for a merge conflict only, for the next run: `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`wiki.ts`), `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06` (`mobile.ts`), `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04` (`peripherals.ts`), `agents/lineage-curator-2026-12-07` (`languages.ts`), `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2` (`data-stores.ts`), `agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05` (`wiki.ts`).
- `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` and `agents/blog-writer-2026-12-08`: superseded by `agents/blog-writer-2026-12-09`; the review says not to take them again.
- `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.
- The original curator and fixer branches under the three above are contained in today's branches, so they need no separate fix.

## For a human

- Approved data branches keep going stale against main faster than three fixes a run can clear them; six are still waiting. Merging approved data branches sooner, or raising this agent's cap for conflict-only merges, would stop the queue growing.
