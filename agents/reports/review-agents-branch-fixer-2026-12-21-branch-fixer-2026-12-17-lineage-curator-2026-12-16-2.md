branch: agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2
reviewed-head: f11f2e410343589651a4dd9d737ba20742293719
verdict: approve

## Reasons

Resolves the merge conflicts with `origin/main` (`src/data/branches/frontier.ts`, `src/data/creators.ts`, `src/data/wiki.ts`) by merging `origin/main` (`cc09df9e6997d36080e7298300058f5415a2fee9`), keeping both sides cleanly. Every reason from the original rejections of `lineage-curator-2026-12-16`, `lineage-curator-2026-12-16-2`, and `tech-scout-2026-12-16` remains resolved.

- Envoy (`web-platform.ts`): unsourced start month removed; now says "built at Lyft by Matt Klein to move the company off a monolith, and open sourced in 2016. Lyft gave it to the Cloud Native Computing Foundation in September 2017."
- Monero (`creators.ts`): Nicolas van Saberhagen credit remains absent.
- OpenEXR (`agents/inbox/done/2026-12-16.md`): byte-for-byte identical to `origin/main:agents/inbox/2026-12-16.md`, keeping the corrected wording and creators.
- Merge conflict resolution: `frontier.ts` keeps both `knowledge-distillation` (2015) from `origin/main` and `federated-learning` (2016) from the branch; `blockchain.ts` keeps all `origin/main` entries and adds `lamport-timestamps`, `vector-clock`, and `zk-snark`.

## Checked

- Full diff against `origin/main` read (26 files, 1123 diff lines) and reports read.
- Data table integrity: `CREATORS` has 1080 keys (0 duplicates, 0 missing from `origin/main`); `WIKI_TITLES` has 1558 keys (0 duplicates, 0 missing from `origin/main`). `monero` absent from `CREATORS`; `envoy`, `siri`, and `zcash` present as previously approved.
- Gates in a throwaway worktree at `f11f2e4`: `tsc --noEmit` clean, `vitest run` 14 of 14 files (302 tests) passed, `build:demo` passed.
- Clean merge with `origin/main` `cc09df9e6997d36080e7298300058f5415a2fee9` (`git merge-tree --write-tree` exit 0).
- Rules: all 14 commits authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, scoped Conventional Commits ending in a period, no trailers or AI attribution, no em or en dashes in added lines, no secrets, stray files, or `node_modules`.
- Facts spot-checked directly against Wikipedia API today:
  - `sailfish-os`: Jolla, Linux-based with proprietary Android layer, original Jolla Phone 2013, updated until 2020, shipped with Jolla Phone (2026). Matches.
  - `preempt-rt`: in development since 2005, Ingo Molnar and Thomas Gleixner, accepted into mainline 20 September 2024, Linux v6.12 first release with built-in real-time. Matches.
  - `envoy`: Wikipedia `Cloud Native Computing Foundation` confirms built at Lyft to move away from a monolith, open source edge and service proxy, contributed September 2017. Matches.
  - `openexr`: ILM 1999, open source 2003, half-precision floating point, Academy Award for Technical Achievement 2007. Matches.
  - `chord`: 2001, Stoica, Morris, Karger, Kaashoek, Balakrishnan at MIT, one of four original DHTs, SIGCOMM Test of Time award 2011. Matches.
  - `vector-clock`: Colin Fidge and Friedemann Mattern, 1988. Matches.
  - `zk-snark`: Bitansky, Canetti, Chiesa, Tromer, 2012. Matches.
  - `discourse`: Jeff Atwood, Robin Ward, Sam Saffron, 26 August 2014, Ruby on Rails, PostgreSQL, GPL. Matches.
  - `midjourney`: David Holz, San Francisco, open beta 12 July 2022 via Discord bot, reported profitable August 2022. Matches.
- Note: this branch and `agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` conflict with each other (`machines.ts`, `creators.ts`, `wiki.ts`), not with `origin/main`. Whichever merges second will need a merge of `main`.
