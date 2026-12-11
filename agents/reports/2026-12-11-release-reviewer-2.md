# Release reviewer, 2026-12-11 (second run)

Against origin/main e388336. Branches were checked out detached in one throwaway worktree outside the main checkout, with the type check, the tests and the demo build. All five new tips are cut from current main, so each tip is also its merged result.

## Approved

- `agents/blog-writer-2026-12-11`: every fact matches main; counts 1,419 nodes and 20 lineages confirmed with `og-counts`.
- `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-07`: conflict merge keeps both sides; also joins a duplicate `children` key in `tools.ts`.
- `agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2`: conflict merge keeps both sides; new `graalvm` credit to Oracle checked.
- `agents/lineage-curator-2026-12-11-2`: 18 nodes; tcpdump, strace, ZeroMQ, Lustre, PowerPoint, Snort and Nagios checked against Wikipedia, parents read from the built tree.
- `agents/tech-scout-2026-12-11-2`: ten sourced candidates.

## Rejected

- None.

## Approved branches still waiting

All five still merge into origin/main e388336 (`git merge-tree`): fixer branches for lineage-curator 2026-11-29-2 (12-10), 2026-12-05 (12-10), 2026-11-30-2, 2026-12-05-2 and 2026-12-06 (12-11). No conflict rejections this run.

## For a human

- Several approved fixer branches and today's curator branches touch `creators.ts` and `wiki.ts` near each other; after the first merges, others may conflict and come back through the fixer.
- `zeromq` hangs from `rabbitmq` for want of an AMQP node.
- The creator coverage floor (70 percent) is still at the edge, as the fixer reports.
- Superseded branches still on origin: `agents/code-health-2026-11-22`, `agents/tech-scout-2026-11-22-2`, `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/blog-writer-2026-12-08` and its fixer branch.
