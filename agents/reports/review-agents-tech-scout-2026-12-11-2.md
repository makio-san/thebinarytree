branch: agents/tech-scout-2026-12-11-2
reviewed-head: 94e931868fd10a7484fa8c552cdfc50e89478bb8
verdict: approve

## What I checked

- Two commits by makio-san, Conventional Commit messages, no trailers. Adds only `agents/inbox/2026-12-11-2.md` and the scout report.
- Cut from origin/main e388336. `tsc --noEmit` clean, `vitest run` 244 of 244, demo build clean.
- Every entry has a source. Re-checked tcpdump, strace, ZeroMQ, Lustre, Snort and Nagios against Wikipedia: years, creators and the facts in the summaries match, except the summary extras the curator already left out (Wireshark on libpcap, "standard first tool" for strace), which are judgement lines, not wrong facts.
- No em or en dashes in added lines.
