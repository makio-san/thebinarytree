# Branch fixer, 2026-12-11

`origin/main` is `e597e2b`. I worked in separate worktrees (`/Users/esma/Developer/tbt-bf-2026-12-11-a`, `-b`, `-c`), branched from origin, and did not touch the shared checkout. Four rejected branches were eligible, all rejected only for a merge conflict with `main`, so none counts as a try. The run cap is three; I took the three carrying the oldest curator work.

## Fixed

Each one: `git merge --no-commit origin/main`, every conflict was two sides adding sibling entries, both kept, then `tsc --noEmit` clean, `vitest run` 244 of 244, and `git merge-tree` with `origin/main` clean. No node ids or object keys repeat (the type check rejects repeated keys in `creators.ts` and `wiki.ts`, and the data tests reject repeated node ids).

### agents/branch-fixer-2026-12-10-lineage-curator-2026-11-30-2 (`7206acc`), on `agents/branch-fixer-2026-12-11-lineage-curator-2026-11-30-2`

- Review: does not merge into main, `frontier.ts`. Against today's main `security.ts` conflicted too.
- Merge `0181bea`: the branch's `xgboost` kept beside main's `dropout`, `batch-normalization`, `u-net`, `yolo` and `faiss` in the machine learning group; the branch's `metasploit` (2003) kept before main's `cheri` (2010) under Buffer Overflow. No facts changed.

### agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2 (`fc3257f`), on `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`

- Review: does not merge into main, `wiki.ts`. Against today's main `security.ts` and `creators.ts` conflicted too.
- Merge `e06d291`: the branch's `ed25519` kept beside main's `ecdsa`; the branch's creator lines (Ed25519, mathlib, Tandem NonStop, structured concurrency and the GIS group) and main's twenty two all kept; the branch's fifteen Wikipedia titles and main's forty two all kept. No facts changed.

### agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06 (`2cdb8a3`), on `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-06`

- Review: does not merge into main, `mobile.ts`.
- Merge `1e6bb4f`: the branch's `qi` and main's `windows-phone`, both 2010, kept as siblings.
- The merged tree failed `test/creators.test.ts` "credits most of what is not a group heading": 69.98 percent against a floor of 70. In the same merge commit I credited `sora` to `OpenAI`, which the node's summary already says ("OpenAI's text to video model"), styled like the existing `gpt-4` and `gpt-5` credits. Sources: Wikipedia, "Sora (text-to-video model)" (https://en.wikipedia.org/wiki/Sora_(text-to-video_model)), "developed by OpenAI"; and OpenAI's own page (https://openai.com/index/sora/), "Sora, OpenAI's video generation model". The reviewer should judge this one line as new content.

## Left

- Run cap of three reached. Still rejected for a merge conflict only, for the next run: `agents/lineage-curator-2026-12-07` (`languages.ts`).
- `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08` and `agents/blog-writer-2026-12-08`: superseded by a later blog branch, as the review says.
- `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.
- `agents/lineage-curator-2026-11-29`, `-11-29-2` and the `lineage-curator-2026-12-05` chain: contained in yesterday's fixer branches `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` and `-12-05`, both approved.
- The earlier curator and fixer branches under today's three are contained in today's branches. All other rejected branches are already in `main`.

## For a human

- The creator coverage floor is still right at the edge: this is the second fixer run in a row that had to add one credit to keep a merge green. Crediting a batch of uncredited nodes on `main`, or having the curator credit every node it adds, would stop this.
- The five superseded branches above are reported every run. Deleting them from origin would shorten the list.
