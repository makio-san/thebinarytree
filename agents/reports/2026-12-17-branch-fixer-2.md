# Branch fixer, 17 December 2026 (second run)

I read the newest review of every rejected branch on the `release-reviewer-*` branches. Three still needed work and I fixed all three. None needed new facts: each fix is a merge of work that review has already approved or asked for. This report is on `agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2`.

## Fixed

### agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (`4f12a94`)

The review (`release-reviewer-2026-12-17`) approved the content but found that the branch no longer merges into `main`: `src/data/branches/operating-systems.ts` conflicted. On `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` I merged `origin/main` (`3faf767`). Both sides only added nodes at the same place in the Linux group: the branch added `uclinux`, and `main` added `wine` and `asahi-linux`. I kept all three. Each id appears once in the dataset. `creators.ts` and `wiki.ts` merged by themselves and gained no duplicate keys. Type check clean, 293 tests pass, and the branch now merges cleanly into `origin/main`. This rejection was only for a conflict, so it does not count as a try.

### agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16 (`0d00208`)

The review said the Envoy and Monero fixes were right, but the branch still carried the OpenEXR inbox entry exactly as it was rejected on 16 December ("the standard file for visual effects", `creators: none`). It asked for `agents/branch-fixer-2026-12-17-tech-scout-2026-12-16` to be merged in. On `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16` I merged that branch. It is already on `main` (`3f8cab7`). The merge was clean and changes only that one entry in `agents/inbox/2026-12-16.md`: it now says "widely used in visual effects and animation", credits Florian Kainz, Wojciech Jarosz and Rod Bogart, and adds openexr.com as a source. Type check clean, 284 tests pass, merges cleanly into `origin/main`. This counts as the second try on `agents/lineage-curator-2026-12-16` (the first was this morning). If this branch is rejected again, it goes to a human.

### agents/lineage-curator-2026-12-16-2 (`c8c9c3c`)

The review (`release-reviewer-2026-12-16-2`) found that this branch merges `agents/lineage-curator-2026-12-16` whole and so has the same Envoy and Monero faults. Its seventeen new nodes passed review. As the review suggested, I merged the fixed branch above into it on `agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2`, so this branch now contains that one too. What changed:

- Envoy (`web-platform.ts`): the summary now reads "built at Lyft by Matt Klein to move the company off a monolith, and open sourced in 2016", with no unsourced start month.
- Monero: the credit to Nicolas van Saberhagen is gone. `creators.ts` conflicted because both sides had appended to the end of the table. I kept every other credit on both sides, dropped `monero`, and kept the `siri` credit (Dag Kittlaus, Tom Gruber, Adam Cheyer) that the 17 December review accepted.
- OpenEXR: the merge carried the corrected entry into `agents/inbox/done/2026-12-16.md`, where the curator had filed it. No second copy of the inbox file was created.

The creator ratio is 1027 of 1465, or 0.701, just over the test's 0.7 floor. Type check clean, 284 tests pass. This is the first try on this branch.

## Skipped

- `agents/tech-scout-2026-12-15-2` and `agents/branch-fixer-2026-12-16-tech-scout-2026-12-15-2`: contained in `agents/branch-fixer-2026-12-17-tech-scout-2026-12-15-2`, which was approved.
- `agents/lineage-curator-2026-12-16`: contained in its fixer branch, which I fixed above.
- `agents/lineage-curator-2026-12-12-2` and `agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2`: contained in the conflict branch I fixed above.
- The older rejected branches that earlier reports listed (the `lineage-curator-2026-12-05-2` chain, `lineage-curator-2026-11-29` and `-11-29-2`, `blog-writer-2026-12-08` and its fixer, the `preview-refresher` branches of 3, 4 and 6 December, `code-health-2026-11-22`, `tech-scout-2026-11-22-2`): unchanged since the earlier runs, which already left them as superseded, contained in an approved fixer branch, or for a human.

## For a human

- The OpenEXR node in `media.ts` has no credit, although the approved inbox entry now names its designers. A curator or fact-checker can add `openexr: ['Florian Kainz', 'Wojciech Jarosz', 'Rod Bogart']`, which would also lift the creator ratio a little.
- The local `main` in `/Users/esma/Developer/the-binary-tree` still has two commits that are not on origin (`c8ddfa9` and `8d55b44`), so `git pull --ff-only` fails there. I left it alone and worked from origin in separate worktrees.
- The 0.7 creator floor is still close (0.701 on the 16-2 branch).
