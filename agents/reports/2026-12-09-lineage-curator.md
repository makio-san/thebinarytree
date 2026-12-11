# Lineage curator, 2026-12-09

Branch `agents/lineage-curator-2026-12-09`, cut from `agents/tech-scout-2026-12-09` (not yet merged) so its inbox could be read. That branch already contains all of `main`.

## Which inbox

Every open inbox file on `main` already has a curator branch waiting for review (the second 2026-12-08 run lists them). Two files had no curator yet:

- `2026-12-09.md` (tech scout, 14 entries). All fourteen added.
- The seven leftovers of `2026-12-08-2.md` (Dropout, Batch normalization, U-Net, YOLO, FAISS, Winamp, LZ4). That file exists only on `agents/tech-scout-2026-12-08-2` and `agents/lineage-curator-2026-12-08-2`, neither merged, so picking it up here would mean carrying a third copy of the file and a likely merge conflict. Left for the run after those branches land.

Every candidate id and name was searched in `src/data` and in the `src/data` diffs of every open agent branch: no duplicates.

## Added (14 nodes, 1 group)

| Node | Parent | Year | Branch file |
| --- | --- | --- | --- |
| WAIS | search-engines | 1990 | networks |
| AltaVista | search-engines | 1995 | networks |
| Baidu | search-engines | 2000 | networks |
| Samba | smb | 1992 | networks |
| LibreSSL | heartbleed | 2014 | networks |
| FreeBSD jail | chroot | 2000 | operating-systems |
| MAME | arcade | 1997 | games |
| 7-Zip | zip | 1999 | media |
| Kazaa | napster | 2001 | media |
| GIMP | gnu-project | 1996 | open-source |
| Apache Mesos | virtualization-cloud | 2009 | open-source |
| Hacker News | web-platforms | 2007 | web-platform |
| Issue Tracking (group) | tools | | tools |
| Bugzilla | issue-tracking | 1998 | tools |
| Jira | bugzilla | 2002 | tools |

All fourteen have a Wikipedia title in `wiki.ts`, checked in one batched API request: every title resolved, and the only redirect (WAIS) is stored as its target, `Wide Area Information Server`. Creators added for eleven; WAIS, Jira and LibreSSL are institutional work with no person credited.

## Sources opened

Wikipedia intros for all fourteen, and full wikitext for Hacker News, AltaVista, GIMP, Apache Mesos, Bugzilla, Jira (software), Samba (software), Kazaa and Wide Area Information Server.

## Choices a human may want to look at

- GIMP sits under `gnu-project`, not `photoshop` as the scout suggested: it does not descend from Photoshop, and the article says Kimball and Mattis asked Stallman in 1997 to let the G stand for GNU.
- Apache Mesos credits Hindman, Konwinski, Zaharia and Ion Stoica, the four the article names for the original Berkeley project. The scout's Ali Ghodsi is not named there. It sits in `virtualization-cloud` beside AWS Lambda; `kubernetes` (2014) is younger, so it cannot be its parent.
- Bugzilla and Jira start a new `Issue Tracking` group in `tools.ts` rather than going under Version Control.
- Kazaa is credited to Jaan Tallinn only, the one BlueMoon programmer the article names. Origin "Netherlands / Estonia": the article says the Dutch company Consumer Empowerment introduced it in March 2001. The Skype summary in `telecom.ts` was not changed to mention Kazaa; a human may want that line.
- WAIS (1990) and AltaVista (1995) are older than their `search-engines` parent (1998), within the ten year rule. Archie, queued on `agents/lineage-curator-2026-12-08-2`, also goes under `search-engines`, so the two branches may need a small merge there.
- No origin for 7-Zip, FreeBSD jail, MAME, Jira, LibreSSL: the text read did not state one.
- Side table entries sit after `chroot` in `wiki.ts` and after `napster` in `creators.ts`, away from where other open branches append.

## Checks

`tsc --noEmit` clean, `vitest run` 226 of 226 passing.
