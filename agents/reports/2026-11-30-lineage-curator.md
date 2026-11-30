# Lineage curator, 2026-11-30

Branch `agents/lineage-curator-2026-11-30`, cut from `agents/tech-scout-2026-11-30` (not merged yet) so its inbox file could be read.

Every older inbox file is already handled on a curator or fixer branch that is waiting for review. Those files are 2026-11-21, 2026-11-24, 2026-11-25-2, the 2026-11-25 and 2026-11-29 web-reader files, 2026-11-28-lineages, 2026-11-29 and 2026-11-29-2. The files with only skipped entries are done too. So this run took `2026-11-30.md` alone. I checked all 15 candidate names against `main` and every unmerged agent branch. None is a node anywhere. KDE, Lucene and Dremel appear only inside other nodes' summaries.

## Added (14 nodes from 14 entries)

Every year, creator and claim was re-checked against the English Wikipedia article. I fetched them in one batched request for the leads, then one article at a time, 5 seconds apart, with no 429s. All 15 titles resolve without redirects.

| Node | Parent | Notes |
| --- | --- | --- |
| Palm OS (1996) | `palm-pilot` | The Palm Pilot gets its first child. |
| webOS (2009) | `linux` | |
| GNOME (1997) | `linux` | The inbox said 1999 for version 1.0, but the article never states the 1.0 date in text. It does say GNOME was started on 15 August 1997, so that is the year used. |
| KDE (1996) | `linux` | Origin Germany. |
| Alpine Linux (2005) | `linux` | August 2005 comes from the infobox. |
| Apache Lucene (1999) | `search-engines` | |
| Apache Solr (2004) | `apache-lucene` | Nested under Lucene, its real parent, rather than beside it as the inbox had it. |
| Apache Thrift (2007) | `protocol-buffers` | |
| RabbitMQ (2007) | `mqtt` | The article says "originally" implemented AMQP, not "first", and the summary follows that. |
| Dremel and BigQuery (2010) | `column-store` | Id `dremel`. The article credits Drill, Impala and Dremio, not Parquet, so Parquet was dropped from the summary. |
| OpenID (2005) | `ldap` | |
| Loongson (2002) | `mips` | Godson-1 was designed in 2001 and released in 2002. Origin China. |
| Mistral AI (2023) | `llm` | Origin France. I left out the claim that Mistral 7B beat Llama 2 13B, which was the company's own benchmark. |
| IntelliJ IDEA (2001) | `editors` | |

There are 13 Wikipedia titles, all checked, and creators for GNOME, KDE, Lucene, Solr, OpenID and Mistral AI.

## Skipped

- **SAML**: confirmed (SAML 1.0 became an OASIS Standard in November 2002), but held back for the layout precision test. With all 15 nodes in, `places every child exactly one link length from its parent` misses by 8.4e-10 against 5e-10. The worst links are `rdrand` and `intel-sgx`, at depth 15 in the x86 chain, not new nodes. I tried holding back each node in turn. Only dropping SAML or dropping OpenID passes (worst miss 3.3e-10). SAML stays in the inbox with a `skipped:` note.

## For a human

- The layout precision test (`toBeCloseTo(1.1, 9)` in `test/layout.test.ts`) still decides what a data run can add. The miss comes from `1 - lengthSq(p)` cancelling near the boundary in `hyperbolicDistance`, and it moves with every node added anywhere. A `code-health` change is still needed: better numerics, or a tolerance that scales with depth. Until then this branch can also turn red when merged with the other waiting data branches.
- Loose parents, kept from the scout: RabbitMQ under `mqtt` (it is an AMQP broker that later added MQTT; the tree has no AMQP or message broker node) and OpenID under `ldap` (an identity lineage rather than a protocol descendant). An identity group holding LDAP, Kerberos, SAML, OpenID and OAuth would be a better home.
- This branch depends on `agents/tech-scout-2026-11-30`, which is not reviewed yet.
