branch: agents/blog-writer-2026-12-15
reviewed-head: 469a7782c9f5d3a886d1f26bfe99df3647eaa6f6
verdict: approve

## Reasons

The post covers exactly what reached `main` after the 14 December post (d8927f6): the two 14 December lineage curator runs (c8310ee, 7a455b5, f6532d5, 5c47e5e), which add 20 nodes and credit WebSocket, HTML5, Atom and Itanium. Every claim matches a node summary or `creators.ts` on `main`, and the tone is plain.

## What I checked

- Commits: both authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files. Only the post and the report change.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` 279 of 279, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main fcb019dbb76335f0ad752f82cd00aadd34680407.
- Counts: `scripts/og-counts.ts --json` on the tip gives 1,536 nodes and 20 lineages; the 20 new ids named in the post are the 7 plug-in era and 13 other nodes from the two runs, so 1,516 before is consistent.
- Every node id linked in the post exists. Claims checked against the summaries: Java applets 1995 and Java 26 removing the API, Shockwave discontinued April 2019, ActiveX 1996 and IE 3.0, Silverlight 2007 and Beijing 2008, support ended October 2021, Server-Sent Events by Ian Hickson and first shipped by Opera in 2006, Dalvik by Dan Bornstein, ART the only runtime in Android 5.0, VLIW by Josh Fisher at Yale and Multiflow 1987, Itanium credited to Bob Rau and Josh Fisher, PA-RISC 1986, systolic array by Kung and Leiserson 1979, Dendral 1964 in Lisp, XCON from 1980 past 10,000 rules by 1989, BITNET 1981, mix network by Chaum 1981, RADIUS 1991, Kademlia and Gnutella, Zip drive 1995 to 2003.
- Outside sources opened myself (Wikipedia): BITNET founded 1981 by Ira Fuchs at CUNY and Greydon Freeman at Yale, first link CUNY to Yale; Silverlight streamed NBC's 2008 Beijing Olympics coverage and support on IE11 ended 12 October 2021; Iomega sold the Zip drive from 1995 to 2003.
- No photo, so no licence to check.

## Note, not a blocker

"All of them faded once browsers dropped the plug-in interfaces they relied on, starting in 2013" is a fair summary for applets, Shockwave and Silverlight; ActiveX faded with Internet Explorer rather than with NPAPI. Loose, not wrong.
