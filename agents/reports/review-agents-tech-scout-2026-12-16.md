branch: agents/tech-scout-2026-12-16
reviewed-head: 8d87e20c4bb52d2b5838d9d605cbb098f5177989
verdict: reject

## Reason

One overstated fact. The OpenEXR summary says it "became the standard file for visual effects". Its only source, the Wikipedia article OpenEXR, says it is "broadly used in the computer-graphics industry, both visual effects and animation" and that it "soon received wide adoption"; it never calls it the standard. Fix: "it became widely used in visual effects and animation". The rest of that entry is right: ILM 1999, open source 2003, half floats, many channels, and the 2007 Academy Award for Technical Achievement is in the article.

While fixing it: `creators: none` is allowed, but the same article's Credits section quotes OpenEXR.org that the format "was designed and implemented by Florian Kainz, Wojciech Jarosz, and Rod Bogart", so the entry can credit them.

## What I checked

- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. Merges cleanly into origin/main 9d3f8c75c4741b08214196f4cc1da04ff93102c4 (`git merge-tree --write-tree`).
- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No em or en dashes in added lines, no secrets, no stray files.
- Tests: 284 of 284. All eight parents exist on main (ray-tracing, renderman, cuda, editors, markdown, bbs, webgl, lorawan) and none of the candidates is in the tree yet.
- Facts checked against the cited Wikipedia articles: rendering equation (Kajiya and Immel et al., 1986), Halide (Ragan-Kelley and Adams, 2012, released 2013), Sublime Text (1.0 on 18 January 2008), Jekyll (Tom Preston-Werner, 5 November 2008), Discourse (Atwood, Ward, Saffron; 1.0 on 26 August 2014), WebXR (superseded WebVR in 2018; WebVR from Vladimir Vukićević, 2014), Meshtastic (Kevin Hester, early 2020): all correct.
