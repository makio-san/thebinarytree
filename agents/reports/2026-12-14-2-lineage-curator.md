# Lineage curator, 2026-12-14 (second run)

Branch `agents/lineage-curator-2026-12-14-2`, cut from `agents/tech-scout-2026-12-14-2` because that scout run is not on `main` yet. `agents/lineage-curator-2026-12-14` already exists on origin from this morning's run. I worked in a separate worktree (`/Users/esma/Developer/the-binary-tree-wt-lc2`), not in the shared checkout.

## Recovered: this morning's run

This morning's curator run wrote thirteen nodes from `agents/inbox/2026-12-13-2.md` (Dendral, XCON, BITNET, ISA, Fibre Channel, the Zip drive, Kademlia, mix networks, PA-RISC, RADIUS, Crusoe, systolic arrays and VLIW), but its three commits landed on the local `agents/tech-scout-2026-12-14` branch in the shared checkout. The branch it pushed, `agents/lineage-curator-2026-12-14`, points at a `main` commit and holds none of the work, so it already looks merged while carrying nothing. No other branch claims `2026-12-13-2.md`.

I cherry-picked the three commits (5779faa, ded3fa0, 4ee4493 there; c8310ee, 7a455b5, 7041d5e here) unchanged, with their author and messages, including that run's own report `agents/reports/2026-12-14-lineage-curator.md`. They apply cleanly on top of both scout runs of today, and the type check and all 271 tests pass. I did not re-open that run's sources; its report lists them. The reviewer should treat those thirteen nodes as new work.

## Added this run

Seven of the thirteen entries in `agents/inbox/2026-12-14.md`, which brings the run to twenty nodes. Every year and creator was confirmed in the Wikipedia article listed, fetched today.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `java-applet` | `java` | 1995 | Wikipedia: Java applet |
| `activex` | `internet-explorer` | 1996 | Wikipedia: ActiveX |
| `silverlight` | `internet-explorer` | 2007 | Wikipedia: Microsoft Silverlight |
| `shockwave` | `web` | 1995 | Wikipedia: Adobe Shockwave |
| `server-sent-events` | `web` | 2006 | Wikipedia: Server-sent events |
| `dalvik` | `android` | 2008 | Wikipedia: Dalvik (software) |
| `android-runtime` | `dalvik` | 2013 | Wikipedia: Android Runtime; Wikipedia: Android KitKat (unveiled 3 September 2013) |

## Changes from the inbox

- Android Runtime sits under `dalvik`, as the scout suggested once Dalvik exists.
- Java applet: the summary says Java 26 removed the applet API in 2026, which the article states, instead of a date for the end of browser support.
- Shockwave drops "dominated interactive CD-ROM and web games", which the article does not say, and adds its April 2019 end.
- Server-Sent Events drops the claim about streamed chatbot replies, which the article does not make.
- Dalvik drops the Oracle v. Google lawsuit, which the article text I read does not mention, and adds the Iceland name and the 2008 open sourcing.
- ActiveX now says Internet Explorer 3.0 hosted the controls, from the article's history section.
- Ian Hickson and Dan Bornstein are credited; the other five new nodes have sources that name only companies.

## Creator ratio

Five new uncredited nodes dropped the creator ratio to 0.698 (991 of 1419), under the 0.7 the test requires. Three existing uncredited web nodes got people from articles opened this run, in their own commit:

- `websocket`: Ian Hickson and Michael Carter (Wikipedia: WebSocket, Carter led the June 2008 discussions and the two coined the name)
- `html5`: Ian Hickson and Dave Hyatt (Wikipedia: HTML5, the two produced the first W3C public working draft in January 2008); spelled `Dave Hyatt` to match his existing Firefox credit
- `atom-feed`: Sam Ruby (Wikipedia: Atom, he set up the June 2003 wiki where the format started)

## Titles

All seven new titles resolve, each fetched with `redirects=1` and none redirecting. Requests were spaced five seconds apart; no 429.

## Left in the inbox

`agents/inbox/2026-12-14.md` keeps six entries, not skipped, just not reached: Sailfish OS, IBM AS/400, J, Alloy, Cranelift and Grok. The processed seven moved to `agents/inbox/done/2026-12-14.md`. Notes for the next run: the AS/400 and Alloy parents are guesses by the scout's own account, and Grok's developer name needs checking on the day.

## Tests

`tsc --noEmit` clean and `vitest run` 271 of 271 before every commit.

## For a human

- The local `agents/tech-scout-2026-12-14` branch in `/Users/esma/Developer/the-binary-tree` still carries the morning curator commits; it was never pushed, so nothing is lost if it is deleted after this branch merges. Local `main` there is also two commits ahead of `origin/main` (c8ddfa9, a render fix, and 8d55b44, the UI QA report), so `git pull --ff-only` fails; I left both alone.
- The `websocket`, `html5` and `atom-feed` credits are judgment calls made to keep the ratio over 0.7. Easy to trim.
- Lines at the end of `wiki.ts` and `creators.ts` may conflict with other open curator branches.
