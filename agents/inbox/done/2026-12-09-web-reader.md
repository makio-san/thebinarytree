# Web reader inbox, 2026-12-09

Three candidates named in pieces read this morning that the tree lacks. Each name was searched in `src/data`, in the inboxes (open and done) and on the open agent branches first, and the facts below come from the sources listed, not from the posts that led to them.

## Netfilter
- year: 1998
- kind: concept
- era: modern
- parent: firewall
- creators: Rusty Russell
- wikipedia: Netfilter
- summary: The packet filtering framework inside the Linux kernel, with iptables as its tool, built to replace ipchains and ipfwadm. Rusty Russell started it in 1998, it was merged into Linux 2.3.15 in August 1999 and shipped in the 2.4 stable kernel.
- sources: https://www.netfilter.org/about.html, https://en.wikipedia.org/wiki/Netfilter
- confidence: high
- found via: https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
- note: netfilter.org names Rusty Russell as founder and initial author and gives November 1999 for the start of the core team; the 1998 start and the 2.3.15 merge date come from Wikipedia. `linux` would also fit as a parent.

## OpenOffice.org
- year: 2000
- kind: concept
- era: modern
- parent: free-software
- creators: Sun Microsystems
- wikipedia: OpenOffice.org
- summary: An open source office suite made from StarOffice, which Sun Microsystems bought from Star Division in 1999 and opened in 2000. Version 1.0 came out on 1 May 2002, and its file format became the OpenDocument standard.
- sources: https://www.openoffice.org/about_us/introduction.html, https://en.wikipedia.org/wiki/OpenOffice.org
- confidence: high
- found via: https://blog.documentfoundation.org/blog/2026/12/07/record-number-of-downloads-and-donations-for-libreoffice/
- note: `free-software` is the group id in `src/data/branches/open-source.ts`; the curator may prefer a node such as `microsoft-word` or a new office suites group. Sun announced the release in July 2000 and the code came out in October 2000.

## LibreOffice
- year: 2010
- kind: concept
- era: modern
- parent: OpenOffice.org (queued above)
- creators: The Document Foundation
- wikipedia: LibreOffice
- summary: A fork of OpenOffice.org by members of its community, announced on 28 September 2010 with the founding of The Document Foundation. Its first stable release came in January 2011, and it became the default office suite in many Linux distributions.
- sources: https://www.libreoffice.org/about-us/who-are-we/, https://www.documentfoundation.org/foundation/history, https://en.wikipedia.org/wiki/LibreOffice
- confidence: high
- found via: https://blog.documentfoundation.org/blog/2026/12/07/record-number-of-downloads-and-donations-for-libreoffice/
- note: the TDF history page confirms LibreOffice was based on OpenOffice.org; the announcement date and first release come from Wikipedia. If OpenOffice.org is not added, put it under `free-software`.
