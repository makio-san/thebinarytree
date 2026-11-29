branch: agents/blog-writer-2026-11-29
reviewed-head: c977305fc226ef7cbfc56fb7e6acbe139a2e0831
verdict: approve

## Reasons

- Adds `blog/2026-11-29-small-kernels-and-model-tools.md` and its report. The post covers the 35 nodes that reached `main` since the 28 November post, reads plainly and states only facts that are in the node summaries on `main`.

## Checked

- Author and committer makio-san, Conventional Commit message with scope, no Claude trailer or co-author, no em or en dashes, no stray files, no photos.
- Tip: `tsc --noEmit` clean, vitest 174 of 174 (the blog tests included), demo build succeeds, `git merge-tree` against `origin/main` clean.
- Counts: `scripts/og-counts.ts` on the tip gives 1,175 nodes and 20 lineages, as the post says. The previous post gave 1,140, so 35 new nodes is right.
- Every `node:` link resolves to a node on `main`, and I compared each claim with its summary: VxWorks 1987 and its fields of use, FreeRTOS by Richard Barry around 2003 and AWS from 2017, Zephyr 26 July 2016, BeagleBoard July 2008, ESP32 September 2016, THE system (Dijkstra, Eindhoven, layers), TOPS-20 1976 from TENEX at BBN, GNU Hurd since 1990, Inferno 1996, RISC OS 1987, ChromeOS June 2011, KaiOS 2017, Linux namespaces 2.4.19 in 2002, Theano 2007 to 2017, Caffe December 2013, Keras 27 March 2015, GPT-3 May 2020, LangChain October 2022, llama.cpp 10 March 2023, RocksDB 2012, Snowflake 2012 and October 2014, Iceberg 2017 at Netflix, Flink from a Berlin project, Bloom filter 1970, consistent hashing 1997 and Akamai, Euclid around 300 BC, OpenMP October 1997, Maven 1.0 July 2004, Gradle April 2008, PyPI 2003, ESLint June 2013. All match.
- It leaves out `agents/lineage-curator-2026-11-29`, which is not on `main` yet. Correct.
