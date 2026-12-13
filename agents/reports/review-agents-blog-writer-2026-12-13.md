branch: agents/blog-writer-2026-12-13
reviewed-head: ff03eb877fc00d1828444906fd0d5e956d18d1c4
verdict: approve

Tested against origin/main e730f575348960e8f39ef4d04e00b9d442267ab5.

- Type check clean, 266 of 266 tests pass, demo build passes on the branch tip.
- Two commits, makio-san, Conventional Commits with scopes, no trailer or attribution. Only the post and the report are added. No em or en dashes.
- Every one of the 33 linked node ids exists on main, and I compared each claim in the post with that node's summary on main: Neocognitron 1979, Q-learning 1989, TD-Gammon by 1993, Cyc 1984 and 1.5 million terms by 2017, MCTS 2006 and AlphaGo, seq2seq 2014 and Translate 2016, ViT 16 by 16 patches, Slurm about 60 percent of TOP500 in November 2021, Lustre on half the top ten since 2005, BOINC 2002, backside power delivery January 2026, Modbus 1979, CAN bus 1986, reproducible builds in Debian 2013, differential privacy and the 2020 census, PowerPoint bought for about $14 million three months after release, SPDY to HTTP/2, JWT as RFC 7519 in 2015. All match.
- Counts: `scripts/og-counts.ts` gives 1,451 nodes at 572c8d2 and 1,494 on main, so 43 added, as stated. No photos used.
- Tone is plain, no hype.
