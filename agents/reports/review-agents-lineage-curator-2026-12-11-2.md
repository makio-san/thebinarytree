branch: agents/lineage-curator-2026-12-11-2
reviewed-head: 45fcccd1755d46c3c005ae747e10e77c464a0d4d
verdict: approve

## What I checked

- Four commits by makio-san (the two scout commits from `agents/tech-scout-2026-12-11-2` it is cut from, the data commit and the report), Conventional Commit messages, no trailers. Changes only `src/data`, the inbox (files moved to `done/`, one skipped note) and reports.
- Cut from origin/main e388336. `tsc --noEmit` clean, `vitest run` 244 of 244, demo build clean.
- Parents read from the built tree for all 18 nodes; each sits where the report says.
- Facts re-checked against Wikipedia (two batched requests, no 429):
  - `tcpdump`: 1988, Lawrence Berkeley Laboratory Network Research Group, Jacobson, Floyd, Paxson, McCanne; libpcap. Correct.
  - `strace`: written for SunOS by Paul Kranenburg in 1991, published early 1992; ptrace. Correct. Parent `sunos` fits.
  - `zeromq`: Hintjens and Sustrik, May 2007; iMatix, original AMQP designer, left the AMQP workgroup in 2010. Correct.
  - `lustre`: begun 1999 by Peter J. Braam at CMU, production March 2003 at LLNL, half the top ten since June 2005. Correct.
  - `powerpoint`: Gaskins, Rudkin, Austin at Forethought, released April 20, 1987 for Macintosh, bought for about $14 million three months later. Correct.
  - `snort` (1998, Roesch, Cisco 2013) and `nagios` (NetSaint 1999, Galstad, renamed 2002) also match.
- No em or en dashes in added lines.

## For a human

- `zeromq` hangs from `rabbitmq`, which is a peer from the same year rather than an ancestor. The report explains it stands in for the AMQP line the tree lacks; acceptable for now, but an AMQP node would be the better parent.
- Merge this after, or together with, `agents/tech-scout-2026-12-11-2`, whose commits it carries.
