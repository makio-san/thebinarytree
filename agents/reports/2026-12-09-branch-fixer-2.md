# Branch fixer, 2026-12-09 (second run)

`origin/main` is `66641c0`. I worked in separate worktrees (`/Users/esma/Developer/tbt-bf-2026-12-09-c` and `-d`), branched from origin, and did not touch the shared checkout. Three rejected branches fixed, oldest rejection first, on two fixer branches. None of the three had been tried before.

## Fixed

### agents/blog-writer-2026-12-08 (`cf26825`), on `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08`

- Review: "The other twelve nodes" is wrong; the period added 23 nodes, ten languages and thirteen others.
- Change (`c5df1e2`): "twelve" to "thirteen". Counted in the post itself: ten new nodes under "The layers underneath" (Let's Encrypt is an older node linked for context) and three under "The rest". Nothing else changed.

### agents/lineage-curator-2026-12-08-2 (`fb7964b`), on `agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08-2`

- Main had moved, so I first merged it (`fd14ff1`). Conflicts in `languages.ts` (the branch's `matplotlib` kept beside main's `scipy` under Python), `media.ts` (`deflate` beside `7-zip` under ZIP, `gnutella` beside `kazaa` under Napster) and `networks.ts` (`dnssec` beside `dns-over-https` under DNS; `wikiwikiweb` and `geocities` beside `matrix-protocol` and `lynx` under the web). Every conflict was two sides adding entries; all kept, no id repeats.
- `telegram` and `xmpp` (`b9172dc`): Telegram now sits in the Cellular Networks group beside WhatsApp and WeChat, and XMPP in Online Services beside ICQ. Wikipedia "Telegram (software)" names WhatsApp only as a competitor (chat import, Bloomberg's newsletter move); "XMPP" mentions ICQ only as a network reached through transports.
- `gdb` and `valgrind` (`8124c46`): GDB moved from GCC (1987, younger than GDB) to the GNU Project node in open-source.ts. Wikipedia "GNU Debugger": "first written by Richard Stallman in 1986 as part of his GNU system". Valgrind moved to the Compilers and Build group as its own entry; Wikipedia "Valgrind" only says it includes a GDB stub, so no parent node is claimed.

### agents/tech-scout-2026-12-08-2 (`efc1ab0`), on the same branch

- The curator branch above contains both scout commits and moved part of its inbox to `done/`, so I fixed it there, as the first run today did for the other scout branch (`2090967`).
- `done/2026-12-08-2.md`: Telegram, GDB and Valgrind now record the parents above, each with the reason.
- `2026-12-08-2.md` (still queued): Dropout, Batch normalization, U-Net and YOLO no longer point at `alexnet`, and FAISS no longer at `word2vec`. All five now point at the `ai` group, which makes no lineage claim, with a note that a curator who finds a supporting page can use a closer parent.
- `done/2026-12-07.md`: the XMPP entry also said `icq`; corrected the same way.

Each branch: `tsc --noEmit` clean, `vitest run` 230 of 230 (blog) and 231 of 231 (curator), and `git merge-tree` with `origin/main` is clean.

## Left

- Run cap of three reached. Today's review rejected seven approved branches because they stopped merging into main. They are merge conflicts only, so they count as no try, and the next run should take them: `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2` (`wiki.ts`), `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06` (`mobile.ts`), `agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21` (`peripherals.ts`), `agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2` (`networks.ts`), `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-01-2` (`frontier.ts`, `operating-systems.ts`), `agents/branch-fixer-2026-12-08-lineage-curator-2026-12-04` (`peripherals.ts`), `agents/lineage-curator-2026-12-07` (`languages.ts`). All still conflict with `66641c0`.
- `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`, `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- The curator's own 2026-12-08-2 report still describes the original parents; it is the record of that run and I left it.
- Valgrind now sits in Compilers and Build, which is about turning source into programs. A debugging and analysis shelf would suit it, GDB and future profilers better if the tree grows one.
- Conflicts keep piling up between approved data branches. Seven went stale at once today.
