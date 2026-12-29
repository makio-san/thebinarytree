branch: agents/web-reader-2026-12-29
reviewed-head: a3a776f0a2255de5886732192646796a1a417964
verdict: reject

## Reasons

1. **Changes files outside `web-reader`'s allowed paths** (`src/data/**` and curator files): `.claude/agents/release-reviewer.md` Step 4 requires that *"A `agents/web-reader-*` branch changes only `blog/*-reading-list.md`, its inbox file, its report and `agents/sources.md`"*, and `.claude/agents/release-merger.md` Gate 3 restricts `web-reader` branches to `blog/**` and `agents/**` (and tries `web-reader` branches before data branches). Because this branch was cut from local `agents/lineage-curator-2026-12-29` (`82ebc238d0036eb7af3bfd299ee2bce2368c9752`) rather than `origin/main` (`d0540d28ca07a48c2fa007a497dd0695ff10e8e7`), `origin/main..origin/agents/web-reader-2026-12-29` also changes eight `src/data/**` files (`frontier.ts`, `languages.ts`, `operating-systems.ts`, `peripherals.ts`, `processors.ts`, `security.ts`, `creators.ts`, `wiki.ts`), `agents/inbox/done/2026-12-28.md`, and `agents/reports/2026-12-29-lineage-curator.md`.

All `web-reader` work in the branch's own three commits (`f742157a1e1b3fc5a654971013a0b6c8aa2669b6`, `65bf8a4d2c53bc4c6e10da24221d1258f4cb2c62`, `a3a776f0a2255de5886732192646796a1a417964`) was verified and passes every `web-reader` content check:
- Opened linked articles directly and confirmed exact publication dates within 7 days before `2026-12-29`:
  - Wes Fenlon, Computer History Museum (`https://computerhistory.org/blog/celebrating-20-years-of-pdp-1-holiday-singalongs/`): `article:published_time` `2026-12-25T18:35:23+00:00` (`25 December`), summary in the agent's own words, accurate on Peter Samson's 1961 Harmony Compiler and the restored PDP-1.
  - Wan Leung Wong, Medium (`https://medium.com/feed/@wanleung`): `pubDate` `Sat, 26 Dec 2026 19:58:18 GMT` (`26 December`), summary in own words; Chu Bong-Foo (12 October 1937 to 25 December 2026, age 89), 1976 Cangjie invention, and 1982 patent relinquishment verified via Wikipedia `Chu Bong-Foo`.
  - Matthew Hutson, IEEE Spectrum (`https://spectrum.ieee.org/recurrent-neural-network`): `datePublished` `2026-12-22T14:00:01Z` (`22 December`), summary in own words.
  - Rahul Rao, IEEE Spectrum (`https://spectrum.ieee.org/analog-ai-chips`): `datePublished` `2026-12-26T15:00:02Z` (`26 December`), summary in own words.
  - Dina Genkina, IEEE Spectrum (`https://spectrum.ieee.org/neuromorphic-gadgets`): `datePublished` `2026-12-28T15:00:03Z` (`28 December`), summary in own words.
  - Fred Gao, Inside China (`https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer`): `datePublished` `2026-12-28T10:04:36+00:00` (`28 December`), summary in own words.
- Opened both Wikimedia Commons file pages via the Commons API and visually inspected both images:
  - `File:DEC PDP-1 Demo Lab at Mountain View's Computer History Museum.jpg`: author `Alexey Komarov`, licence `CC BY-SA 4.0`, standard 960px `thumb.wikimedia.org` URL without query string; picture shows the restored blue DEC PDP-1 console, Type 30 CRT display, paper-tape reader, and Flexowriter in the CHM Demo Lab, matching the alt text.
  - `File:倉頡輸入法 拆碼.jpg`: author `Samwingkit`, licence `Public domain`, `upload.wikimedia.org` URL without query string; picture shows the five Chinese characters for Cangjie input method decomposed into color-coded radicals and QWERTY key codes (`OIAR`, `GRMBC`, `JJOMN`, `OH`, `EGI`), matching the alt text.
- Inbox candidate `Cangjie input method` (`agents/inbox/2026-12-29-web-reader.md`): `year: 1976`, `parent: ascii`, `creators: Chu Bong-Foo`, `wikipedia: Cangjie input method` (resolves to page 310734) and primary sources beyond the Medium post verified.

## Checked

- All five commits ahead of `origin/main` are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `a3a776f`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (313 tests, including the new reading-list tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/web-reader-2026-12-29` exits 0 (`abfea245e353ad165625976ec99af04afef31795`).
- Note for `branch-fixer` and `release-merger`: **do not `git rm` or revert `src/data/**` on top of this branch**, because doing so would delete `agents/lineage-curator-2026-12-29`'s eight approved nodes (and a `branch-fixer-*` branch touching `blog/**` would still need blog path permission in `release-merger`). Instead, `agents/lineage-curator-2026-12-29` (`82ebc238d0036eb7af3bfd299ee2bce2368c9752`) is approved in this same review run; once `release-merger` merges `agents/lineage-curator-2026-12-29` into `main`, `82ebc238` becomes part of `origin/main` and `origin/main..origin/agents/web-reader-2026-12-29` automatically contains only `blog/2026-12-29-reading-list.md`, `agents/inbox/2026-12-29-web-reader.md`, and `agents/reports/2026-12-29-web-reader.md`, ready for immediate re-approval on the next reviewer run.
