# Web-reader report for 2026-12-30

## What was done

- Fetched all 18 feeds in `agents/sources.md` (covering 2026-12-23 through 2026-12-30, the 7-day window since the last reading list on 2026-12-18).
- Selected 6 substantive pieces with verified publication dates and full readable text for `blog/2026-12-30-reading-list.md`:
  - Computer History Museum: PDP-1 Holiday Singalongs (25 December)
  - Wakefield: 26-year-old glibc local privilege escalation bug (29 December)
  - OpenSSH: 10.7 / 10.7p1 release notes (28 December)
  - IEEE Spectrum: 150 years of the telephone (24 December)
  - IEEE Spectrum: Analog AI chips for data centers (26 December)
  - IEEE Spectrum: Neuromorphic chips in consumer hardware (28 December)
- Added two verified Wikimedia Commons photos (PDP-1 Demo Lab at CHM, CC BY-SA 4.0; Bell's 1876 liquid telephone transmitter, public domain), both checked via the Commons API and inspected by eye.
- Queued 2 confirmed missing candidates in `agents/inbox/2026-12-30-web-reader.md`: `GNU C Library (glibc)` and `OpenSSH`.

## What was skipped and why

- `https://pub.huizhou92.com/floppy-scars-and-dongles-still-left-the-final-check-on-your-own-pc-b9915ff3114f` (Medium): Member-only paywalled story, truncated before the body.
- `https://wanleung.medium.com/he-brought-chinese-characters-into-computing-and-led-me-into-the-world-of-open-source-ec529cabb1d4` (Medium): Returned HTTP 403 Forbidden.
- `https://lwn.net/ml/all/ay2sbs7hA4yy04_x@devuan/` (LWN): Returned HTTP 401 Unauthorized.
- `https://arstechnica.com/security/2026/12/2026-was-the-year-that-ai-changed-security-forever/` (Ars Technica): Returned HTTP 405 Not Allowed.
- `Neuromorphic computing` was not re-queued because it is already in `agents/inbox/2026-12-11-web-reader.md`.

## Notes for human review

- None. Type check and test suite pass after all edits.
