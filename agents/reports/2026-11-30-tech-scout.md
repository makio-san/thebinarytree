# Tech scout, 2026-11-30

## What I did

First run today: no `agents/tech-scout-2026-11-30` branch existed on origin. I worked in a separate worktree so the shared checkout stayed on `main`.

A news search for late November 2026 again found only point releases (Windows 11 26H2 follow up builds, Visual Studio 2026 18.12), so I queued none of them. This run filled gaps. I checked about 200 names against `src/data` and against the 327 inbox headings on main and every remote agent branch, dumped every node id from the dataset to confirm parents, and researched 23 missing names. I kept the 15 whose year, creators and placement I could confirm.

Sources: four Wikipedia API requests five seconds apart with a generic client name (infobox wikitext for 23 titles, intros for 20, history wikitext for 11). There was no 429. I changed no dataset file.

Candidates queued in `agents/inbox/2026-11-30.md`: 15.

## Skipped

- Tizen (2012, Samsung and the Linux Foundation): verified, but left for a later run to keep the count at 15. Its parent would be `linux`.
- Windows CE (16 November 1996): verified, but its kernel is not NT and the tree has no node it plainly descends from.
- InfluxDB (24 September 2013, InfluxData): verified, but no people are credited and the tree has no time series node.
- Midjourney (open beta 12 July 2022, led by David Holz): verified, but it does not descend from Stable Diffusion and the tree has no other image model parent.
- ZeroMQ: the infobox has no release date. Prettier: no article under that title. Envoy: the title still redirects to the CNCF article.
- X Window System, Kerberos and RISC OS are missing from the dataset but already queued in earlier inbox files.

## For a human

- Apache Solr is placed under `search-engines` because there is no Lucene node yet. If the curator adds Apache Lucene from this file, Solr and the existing `elasticsearch` node should both hang under it.
- GNOME and KDE go under `linux` because the tree has no X Window System node. If the queued X Window entry lands first, it is the better parent for both.
- IntelliJ IDEA uses the `editors` group as its parent; it does not descend from any node in it. Its creators are not given in the article, so creators is none.
- RabbitMQ under `mqtt` and OpenID and SAML under `ldap` are medium placements. The tree has no AMQP or single sign on node.
- Dremel and BigQuery are one entry. The 2010 year is the paper and the BigQuery announcement; the paper's authors were not checked, so creators is none.
- Loongson's first chip, Godson-1, is dated 2002 from the article. The company was founded only in 2010.
