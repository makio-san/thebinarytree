branch: agents/blog-writer-2026-12-01
reviewed-head: a2375c41657875b12bd8d1a0edb1be3725576c55
verdict: approve

## Reasons

A plain post on the 14 nodes that reached `main` since the 29 November post, plus the writer's report. Every fact matches the node summaries and `creators.ts` on `main`; no hype, no photos.

## Checked

- Rules: every commit authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer or co-author line, no em or en dashes in added lines, no secrets, node_modules or stray files.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` passes, `vite build --config vite.demo.config.ts` succeeds. The branch is cut from the current `main`, so this is also the merged result.
- `git merge-tree --write-tree origin/main` against `25b56e0d72b35d61e9e445cf85519ad0d4b1ea98`: merges cleanly.
- Vitest on this branch runs 188 tests including the blog tests; all pass.
- Counts: `scripts/og-counts.ts --json` on `main` gives 1,189 nodes and 20 lineages, as the post says.
- Facts against `main`: Palm OS 1996, Garnet OS, webOS in 2009 on the Pre, LG TVs since 2014; KDE 1996 by Matthias Ettrich at Tübingen; GNOME 15 August 1997 by de Icaza and Mena, Red Hat the largest contributor; Alpine Linux August 2005 with musl, BusyBox, OpenRC; Lucene 1999 and Apache in September 2001; Solr 2004 at CNET by Yonik Seeley, Apache January 2006; Dremel 2010 paper, BigQuery; RabbitMQ 2007, Erlang, AMQP then MQTT and STOMP; Thrift April 2007 paper, child of `protocol-buffers`; OpenID May 2005 by Brad Fitzpatrick; IntelliJ IDEA January 2001; Loongson Godson-1 2002; Mistral AI April 2023, open weights. All match.
