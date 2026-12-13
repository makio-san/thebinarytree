branch: agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2
reviewed-head: ef81842aafe9badb302acad08cf2f3de6c6b2768
verdict: approve

Tested against origin/main e730f575348960e8f39ef4d04e00b9d442267ab5.

- The only reason in the earlier rejection was a conflict with main in `src/data/creators.ts`. The branch now merges main at e730f57 and `git merge-tree` against origin/main is clean.
- The merge keeps main's appended creators followed by the branch's. To keep the coverage floor it credits selinux to the National Security Agency; Wikipedia's SELinux article says its key concepts come from NSA projects, and the fixer quotes the NSA's first release of 22 December 2000. Right.
- Type check clean, demo build passes. On the first run two tests (creators names, cone layout) failed by passing the 5 second timeout while the machine was busy; a second run on the same tip passed 262 of 262. Not a content failure.
- Two commits, makio-san, Conventional Commits, no trailer. The report `2026-12-13-branch-fixer-2.md` is clear and has no dashes.
