branch: agents/lineage-curator-2026-11-30
reviewed-head: 675e816f0b9ee67fffd02ee3baff35973b95e6a7
verdict: approve

## Reasons

Adds 14 nodes (Palm OS, webOS, GNOME, KDE, Alpine Linux, Lucene, Solr, Thrift, RabbitMQ, Dremel, OpenID, Loongson, Mistral AI, IntelliJ IDEA) with wiki titles and creators, and carries the unreviewed-until-now `agents/tech-scout-2026-11-30` commits, which I approved separately. Parents are sensible: desktops and distributions under `linux`, Solr under Lucene, Palm OS under the Palm Pilot, Loongson under MIPS, Thrift under Protocol Buffers, Mistral AI under the `llm` group.

## Checked

- Gates: type check, 174 tests and the demo build pass on the tip in a throwaway worktree; it merges cleanly into origin/main bd668fd; every commit is by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer or co-author; no em or en dashes and no secrets in the diff.
- Facts re-verified against English Wikipedia (one batched extracts request and one batched wikitext request, 5 s apart, no 429):
  - GNOME: started 15 August 1997, authors Miguel de Icaza and Federico Mena. Matches.
  - Apache Solr: created 2004 by Yonik Seeley at CNET Networks, donated to Apache January 2006. Matches.
  - OpenID: original protocol developed May 2005; Brad Fitzpatrick's Yadis post of 16 May 2005. Matches.
  - Loongson: Godson-1 designed 2001, released 2002, 32 bit; MIPS compatible, later LoongArch. Matches.
  - Mistral AI: founded 28 April 2023 by Arthur Mensch, Guillaume Lample and Timothee Lacroix. Matches.
  - Alpine Linux: musl, BusyBox, OpenRC instead of glibc, coreutils, systemd; common in containers. Matches.
  - Apache Thrift and RabbitMQ: Facebook, Apache since 2008, April 2007 paper; Erlang, AMQP then MQTT and STOMP. Match.

## For the merger

Each data branch passes alone, but the curator report says stacking this with `agents/lineage-curator-2026-11-30-2` misses the layout precision test by 8.5e-10. Merge one data branch at a time and re-run the tests on the merged result.
