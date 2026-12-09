branch: agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08-2
reviewed-head: 5d56a5baf70d6b2396ac7c24c3e159712734e178
verdict: approve

## Reasons

Every reason in the rejection of `agents/lineage-curator-2026-12-08-2` (`fb7964b`) is dealt with:

1. `telegram` is no longer under `whatsapp`; it sits in the cellular networks group beside WhatsApp with no lineage claimed.
2. `xmpp` is no longer under `icq`; it sits in the online services group beside ICQ.
3. `gdb` (1986) is no longer under `gcc` (1987); it sits under the GNU Project node, which the article supports ("written by Richard Stallman in 1986 as part of his GNU system").
4. `valgrind` is no longer under `gdb`; it is its own entry in the compilers and build group.

The branch also corrects the parents proposed in the 2026-12-08-2 tech scout inbox (Telegram, GDB, Valgrind, and the five AI candidates that pointed at `alexnet` or `word2vec` now point at the `ai` group), which covers the rejection of `agents/tech-scout-2026-12-08-2` as well. The merge of main (`fd14ff1`) kept both sides in every conflict.

## Checked

- Throwaway worktree on the tip: `tsc --noEmit` clean, `vitest run` 231 of 231, demo build passes. Merges cleanly into origin/main 66641c09a7b58ed7489f1d5661ccabef85440e81.
- All nine commits authored and committed by makio-san <killbillbeatrixx@gmail.com>, scoped Conventional Commits, no trailer or attribution, no em or en dashes in added lines. Only data, inbox and report files changed.
- Facts re-verified today on Wikipedia: Telegram launched for iOS 14 August 2013, founded by Pavel and Nikolai Durov, groups up to 200,000; Archie written 1990 by Alan Emtage at McGill, first Internet search engine; WikiWikiWeb launched 25 March 1995 by Ward Cunningham, read only since 2015; GeoCities started November 1994 by Bohnett and Rezner, Yahoo bought it in 1999 as the third most visited site; Gnutella released on 14 March 2000 by Frankel and Pepper of Nullsoft after the AOL acquisition; Valgrind released 27 July 2002.
- Placements of the other new nodes (Safari under WebKit, Gecko under Netscape, DNSSEC under DNS, ECDSA under ECC, Deflate under ZIP, OpenType under TrueType, Gnutella under Napster, Metal under OpenGL, Matplotlib under Python) were found reasonable in the earlier review and are unchanged.

## Note

This branch and `agents/lineage-curator-2026-12-09-2` both add to several of the same data files; whichever merges second may need a conflict fix.
