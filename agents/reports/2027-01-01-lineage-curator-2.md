# Lineage curator, 2027-01-01 (second run)

Branch `agents/lineage-curator-2027-01-01-2`, cut from unmerged `origin/agents/tech-scout-2027-01-01-2` (`98d0a96`, cleanly two commits ahead of `main` at `201a4fb`). Ten nodes added, one skipped.

## Which inbox files

Older open inbox files on `main` are either already handled on unmerged curator or fixer branches (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`, and `2026-12-27.md`) or contain only `skipped:` entries. I reviewed `agents/inbox/2027-01-01-web-reader.md` (1 entry, now on `main`; skipped for lineage reasons and kept in `agents/inbox/` with a `skipped:` note) and processed the newest unmerged tech-scout inbox, `agents/inbox/2027-01-01-2.md` (10 entries), archiving it to `agents/inbox/done/2027-01-01-2.md`. Before writing, all candidate ids were checked against `src/data/` and against the diffs of all unmerged agent branches with no duplicates found.

## Added

| Id | Year | Parent | File | Source verified |
| --- | --- | --- | --- | --- |
| `nats` | 2010 | `rabbitmq` | networks.ts | Wikipedia `NATS Messaging` (Derek Collison, originally written in Ruby for Cloud Foundry, later ported to Go, CNCF stewardship), GitHub `nats-io/nats-server` metadata, and CNCF November 2026 graduation announcement (graduated 2 November 2026, announced 10 November 2026) |
| `flatbuffers` | 2014 | `protocol-buffers` | tools.ts | Wikipedia `FlatBuffers` (Wouter van Oortmerssen, open-sourced by Google, zero-copy deserialization, games and `.proto` schema support), GitHub `google/flatbuffers` metadata (`created_at` 19 May 2014), and Google Open Source release coverage (June 2014) |
| `json-schema` | 2009 | `json` | tools.ts | IETF `draft-zyp-json-schema-00` / `draft-zyp-json-schema-01` (5 December 2009 by Kris Zyp) and `json-schema.org` specification editors history (Austin Wright, Henry Andrews, Ben Hutton, Greg Dennis) |
| `webcodecs` | 2021 | `webrtc` | web-platform.ts | GitHub `w3c/webcodecs` metadata (`created_at` 21 June 2019), W3C Media Working Group specification, Chromium Chrome 94 launch notes (September 2021), and MDN `WebCodecs_API` documentation |
| `ros-2` | 2017 | `ros` | robotics.ts | GitHub `ros2/ros2` metadata (`created_at` 24 February 2015), Open Robotics Ardent Apalone release notes (December 2017), and ROS 2 DDS middleware documentation |
| `mujoco` | 2012 | `control-perception` | robotics.ts | Wikipedia `MuJoCo` (University of Washington Movement Control Laboratory, 2012 paper by Emanuel Todorov, Tom Erez and Yuval Tassa, acquired by Google DeepMind October 2021, Apache 2.0 open source May 2022) and GitHub `google-deepmind/mujoco` metadata |
| `zanzibar` | 2019 | `oauth` | networks.ts | Wikipedia `Google Zanzibar` and USENIX ATC '19 paper "Zanzibar: Google's Consistent, Global Authorization System" (July 2019, Ruoming Pang, Ramón Cáceres, Mike Burrows and co-authors, Spanner-backed relationship tuples and zookies) |
| `dbt` | 2016 | `snowflake` | data-stores.ts | GitHub `dbt-labs/dbt-core` metadata (`created_at` 10 March 2016) and Fishtown Analytics / dbt Labs founding history (Tristan Handy, Drew Banin and Connor McArthur in 2016) |
| `pulumi` | 2018 | `terraform` | open-source.ts | Wikipedia `Pulumi`, GitHub `pulumi/pulumi` metadata (`created_at` 31 October 2016), and Pulumi public launch coverage (18 June 2018, co-founders Joe Duffy, Luke Hoban and Eric Rudder) |
| `libsql` | 2022 | `sqlite` | data-stores.ts | GitHub `tursodatabase/libsql` metadata (`created_at` 29 September 2022, open-source and open-contribution fork of SQLite) and ChiselStrike / Turso founding history (Glauber Costa and Pekka Enberg) |

All candidate Wikipedia titles were checked in one batched MediaWiki API request (`redirects=1`, HTTP 200, no 429). `NATS Messaging`, `FlatBuffers`, `Google Zanzibar`, `MuJoCo`, `Pulumi` and `Flame graph` resolved to dedicated articles. `JSON Schema` redirects only to a section of `JSON` (`JSON#Metadata and schema`), and `WebCodecs`, `ROS 2`, `Dbt (software)` and `LibSQL` have no English Wikipedia articles, so `json-schema`, `webcodecs`, `ros-2`, `dbt` and `libsql` are left without titles.

## Skipped

- **Flame Graphs** (`agents/inbox/2027-01-01-web-reader.md`): Year (2011), creator (Brendan Gregg) and Wikipedia article (`Flame graph`) are confirmed, but the proposed parent `ebpf` arrived in Linux 3.18 in 2014, three years after Gregg invented Flame Graphs in 2011 to visualize DTrace stack traces while debugging MySQL CPU usage at Joyent. DTrace is not in the tree yet, so there is no honest parent. Kept in `agents/inbox/2027-01-01-web-reader.md` with a `skipped:` note.

## Changes from the inbox

- `zanzibar`: added the dedicated Wikipedia article `Google Zanzibar` (listed as `none` in the inbox), verified via the MediaWiki API, and added second paper author `Ramón Cáceres` alongside `Ruoming Pang` and `Mike Burrows` in `src/data/creators.ts`.
- `nats`: noted its original Ruby implementation for Cloud Foundry before the Go rewrite, matching Wikipedia `NATS Messaging`.
- `flatbuffers`, `json-schema`, `webcodecs`, `mujoco`, `libsql`: tightened release dates and provenance details in summaries to match the opened primary sources (June 2014 for FlatBuffers, December 2009 IETF draft for JSON Schema, September 2021 Chrome 94 for WebCodecs, October 2021 DeepMind acquisition for MuJoCo, ChiselStrike/Turso for libSQL).

## For a human to look at

- `webcodecs` sits under `webrtc` as proposed in the inbox because it exposes browser media codecs widely paired with WebRTC and real-time media pipelines, though it also serves non-WebRTC browser video editors and players.
- `zanzibar` sits under `oauth` as proposed in the inbox to group modern web and cloud authorization concepts, though Zanzibar is a relationship-based access control database rather than a descendant of OAuth's delegation protocol.
- `dbt` sits under `snowflake` as proposed in the inbox because Snowflake is the tree's cloud data warehouse node, though dbt targets multiple cloud data warehouses (originally Amazon Redshift as well as Snowflake and BigQuery).
- Two entries (`webcodecs`, `ros-2`) have no individual human creator entries in `src/data/creators.ts`, matching the inbox and existing convention for multi-organization standards and community releases.

Type check (`tsc --noEmit`) and the full test suite (15 files, 323 tests) pass.
