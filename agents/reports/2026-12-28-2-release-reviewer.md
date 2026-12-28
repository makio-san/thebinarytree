# Release reviewer, 28 December 2026 (run 2)

Reviewed against `origin/main` `220fb92cc77d50e4acf1ae006d805505c6ecffa2` in a throwaway git worktree outside the main checkout.

## Done

- Audited all 29 unmerged work branches on `origin/agents/*` ahead of `origin/main` (`220fb92cc77d50e4acf1ae006d805505c6ecffa2`).
- Confirmed that today's earlier reviewer run (`origin/agents/release-reviewer-2026-12-28` at `750f6d1a041332660bd15f410854e3ae60ba4a50`) already recorded current reviews matching the exact branch tips of all six 28 December branches (`agents/ui-qa-2026-12-28`, `agents/tech-scout-2026-12-28`, `agents/tech-scout-2026-12-28-2`, `agents/lineage-curator-2026-12-28`, `agents/lineage-curator-2026-12-28-2`, and `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`), and that no branch tip moved afterwards.
- Tested all seven currently approved unmerged branches against `origin/main` (`220fb92cc77d50e4acf1ae006d805505c6ecffa2`) with `git merge-tree --write-tree origin/main origin/<branch>`:
  - `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`): clean merge (`5ed94a2660db7464a31ed6ac0024b2354ca57dad`).
  - `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`): clean merge (`f7e8f2ecd4f827184dfc5a7817a433fea4d0b392`).
  - `agents/ui-qa-2026-12-28` (`a9a5a9e5f7ab9eec29287e8c9848826980b91967`): clean merge (`5d092c533cb3c26aa1d704968d9df0422f92e337`).
  - `agents/tech-scout-2026-12-28` (`09bdf3a6edc6870c80d5c03d3abaaddf75c8e1e6`): clean merge (`b4ffcb8b3f3e0afc4f703db6b4bee999ede87f2d`).
  - `agents/lineage-curator-2026-12-28` (`68c57561ee85c38670fa4e6ed542c00022f0ffa8`): clean merge (`9683f54c965758353dc8de11542828ef1e42702b`).
  - `agents/lineage-curator-2026-12-28-2` (`7386825bf425a19a337bcac7d583a1152331fe18`): clean merge (`6249f84b3ce90eddd8ea64db6cda45108686b251`).
  - `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015a87640cc9ca4f650768088c9870dd7edd`): clean merge (`3a8c213eef28fac9acb45977edf200c1b105bb37`).

## Skipped

- Wrote no new `review-*.md` files: all seven approved branches still merge cleanly into `origin/main`, and the remaining 22 unmerged work branches already carry a current `verdict: reject` review for their exact tip SHA.

## For a human

- `agents/lineage-curator-2026-12-28`, `agents/lineage-curator-2026-12-28-2`, and `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` all append entries at the tail of `src/data/creators.ts` and `src/data/wiki.ts` from `220fb92`; once the first one merges into `main`, the others will need a conflict rejection and a `branch-fixer` merge of `main`.
- All three approved top-level lineage branches (`accessibility`, `bioinformatics`, and `gis`) update the lineage count in `README.md` as instructed in `.claude/agents/lineage-curator.md`, which remains outside the data-branch path whitelist in `.claude/agents/release-merger.md` Gate 3.
- When `branch-fixer` updates `Oxc` on `agents/tech-scout-2026-12-28-2`, the curator may also note on `RP2350` (`creators: Luke Wren`) that Raspberry Pi's ASIC team designed the microcontroller as a whole while Luke Wren designed its open-source Hazard3 RISC-V cores.
