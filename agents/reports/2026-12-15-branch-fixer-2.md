# Branch fixer, 15 December 2026, second run

I read the newest review of every rejected branch on the `release-reviewer-*` branches. Since the first run of the day, one new branch was rejected: `agents/web-reader-2026-12-15`. It has not been tried before, its tip on origin is still the reviewed head, and no other branch contains it.

## Fixed

### agents/web-reader-2026-12-15 (`3e6c9ec`), on `agents/branch-fixer-2026-12-15-web-reader-2026-12-15`

The review (`release-reviewer-2026-12-15`) found that two summaries in `blog/2026-12-15-reading-list.md` claimed more than their pieces say, and asked for two smaller wording fixes. I opened each piece myself.

1. VPPA piece (Carolina Rossini, The Conversation). The article says that Salazar alleged the Meta pixel let Facebook identify him and the videos he played. The summary now says the case was "brought over a tracking pixel that the plaintiff said sent his viewing data to Facebook", so it is an allegation and not a finding.
2. Oxide RFD 801 (Bryan Cantrill). The comprehensibility section says that in an LLM age human comprehensibility keeps a team from becoming dependent on LLMs merely to comprehend its own systems. The rule that no code goes up for review before a human has read it is in the self-review section. The summary now gives the first as the reason and states the second as a separate rule.
3. Hash function piece (Mriganka Dey, Medium, read through the author's feed because the post page refuses scripts). The post says writing the proof out found one mistake in the paper proof (a block can end after 120 secret words, not 128). The summary now says writing the proof in Lean "turned up a slip in the paper version".
4. Type checker piece (Andrii Suruhov, Medium, read through the author's feed). The author says two of the traps, including the preset, are "defaults rather than mistakes". The summary never calls the preset a mistake, so I left that paragraph as it was.

Type check clean and all 276 tests pass on the new tip. Only the reading list changed, besides this report.

## Left

- `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` and `agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`: fixed in the first run today (merge conflicts), and those branches have not been reviewed yet.
- Every other rejected branch is superseded, contained in a branch that is not rejected, or already in main, as the first report of today lists.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` still has two commits that are not on origin (`c8ddfa9` and `8d55b44`), so `git pull --ff-only` fails there. I did not touch it and worked from origin in a separate worktree.
