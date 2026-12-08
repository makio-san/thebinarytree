branch: agents/lineage-curator-2026-12-08-2
reviewed-head: fb7964b8844f4d2921b0cdd412ad964894c66d05
verdict: reject

## Reasons

Four nodes hang under parents no source supports. A parent in this tree is a lineage claim, so a wrong parent is a wrong fact; this is the same standard the 2026-12-08 review applied to Zoom under Skype and AIM under ICQ.

1. `telegram` is a child of `whatsapp`. The Wikipedia article "Telegram (software)" mentions WhatsApp only as a competitor (chat import, Durov's criticism, Bloomberg moving its newsletter). Telegram does not descend from WhatsApp. Find a sourced parent (the messaging group itself would do) or leave it out.
2. `xmpp` is a child of `icq`. The "XMPP" article mentions ICQ only as a network reached through XMPP transports and in a 2003 press release comparing user bases. Jabber was an open protocol, not a successor of ICQ. Use the messaging or protocol group instead.
3. `gdb` (1986) is a child of `gcc` (1987), a parent younger than its child. The curator's own report says the article ties GDB to Emacs, not GCC ("written ... after his GNU Emacs was reasonably stable"). Put it under `emacs` or the GNU node, as the source supports.
4. `valgrind` is a child of `gdb`. The "Valgrind" article only says Valgrind includes a GDB stub; nothing makes it a descendant of GDB. Find a sourced parent or place it under a tools group.

## Checked and fine

- Type check, 226 of 226 tests and the demo build pass in a throwaway worktree; merges cleanly into origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268.
- Commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes; only data, inbox and report files changed.
- Facts confirmed on Wikipedia today: GDB written by Stallman in 1986 (infobox and History); Metal released June 2014 and combining OpenGL and OpenCL functions; Valgrind's GDB stub. The other placements (Safari under WebKit, Gecko under Netscape, DNSSEC under DNS, ECDSA under ECC, Deflate under ZIP, OpenType under TrueType, Gnutella under Napster, Metal under OpenGL, Matplotlib under Python) are reasonable.
- The branch contains the two commits of `agents/tech-scout-2026-12-08-2` (rejected today for the same parents).
