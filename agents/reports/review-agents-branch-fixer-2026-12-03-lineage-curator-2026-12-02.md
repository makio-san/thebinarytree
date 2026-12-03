branch: agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02
reviewed-head: a09a8d449838dded93efd52f51463abeecfedd11
verdict: approve

## Original rejection

`agents/lineage-curator-2026-12-02` at 86578ad was rejected on 2026-12-03 for double encoded right single quotes (bytes C3 A2 C2 80 C2 99) in the summaries of dall-e, wii, unreal-engine, unity-engine, windows-phone, powershell, macbook-air and crowdstrike-outage.

- Dealt with: fix commit 82b60c0 changes those 8 lines only. Across the whole diff against origin/main the byte sequences C3 A2, C2 80, C3 83 and EF BF BD occur 0 times; the only non ASCII character added is U+2019, 9 times (powershell has two). Wording unchanged.

## Checked

- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san on all five commits, scoped Conventional Commits, no Claude trailer, no em or en dashes, no deletions, no stray files.
- 13 new ids, each once; no duplicate keys in creators or wiki maps. Parents: dall-e under gpt-3, bert under transformer, cpp11 under cpp, ecmascript-2015 under javascript, powershell under command-line, arch-linux under linux, windows-vista under windows-xp, windows-phone in the phones group, macbook-air under intel-mac, unreal-engine and unity-engine under game-engine, wii under nes, crowdstrike-outage under systems-security.
- Facts re-verified against English Wikipedia (nodes not checked in the earlier review): powershell (Snover, Monad Manifesto 2002, released November 2006, open source August 2016), unreal-engine (Tim Sweeney, for Unreal in 1998), unity-engine (announced and released June 2005 at WWDC for Mac OS X), macbook-air (introduced by Jobs at Macworld, 15 January 2008), dall-e (revealed 5 January 2021, modified GPT-3), cpp11 (published 2011, formerly C++0x). The earlier review already checked windows-vista, wii, arch-linux, bert, crowdstrike-outage and windows-phone.

## Notes

- `agents/lineage-curator-2026-12-01-2` also gives gpt-3 a child (gpt-4); whichever lands second will need an easy add/add merge in `frontier.ts`, `creators.ts` and `wiki.ts`.
- This branch carries the fixer's report, which also covers the 2026-11-29-2 fix.
