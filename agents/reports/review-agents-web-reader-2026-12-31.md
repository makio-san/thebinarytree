branch: agents/web-reader-2026-12-31
reviewed-head: 24c2b12aedbc8f82ff6b5f93f807401ae1383d96
verdict: approve

## Reasons

Adds `blog/2026-12-31-reading-list.md` with five substantive computing pieces published between 24 and 30 December 2026 (all within the seven-day window before `2026-12-31` and none previously linked in `blog/`), one verified `CC BY-SA 3.0` Wikimedia Commons photograph matching its alt text, and `agents/reports/2026-12-31-web-reader.md`.

## Checked

- Both commits ahead of `origin/main` (`56bf71fd09ce908b8d2b764ed67f63410ed5a5b7` and `24c2b12aedbc8f82ff6b5f93f807401ae1383d96`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Changed paths against `origin/main` (`d78ee26e64374c4104a07fedc194edc3d5a5bcee`): only `blog/2026-12-31-reading-list.md` and `agents/reports/2026-12-31-web-reader.md`.
- Opened all five linked posts and verified publication dates, authors, sites, links, and short summaries in the author's own words with no copied text:
  - `https://wakefield.co/research/glibc-local-privilege-escalation` (`datePublished` `2026-12-29`, 29 December, by `Yigit Colakoglu, Toon Kling, Ozgun Kultekin, and Taha Biyikli` at Wakefield): local root bug `CVE-2026-136270` from `OUTPUT_CHARSET` added in August 1999 without setuid filtering, reaching `fprintf` via UTF-7 error strings in `su`.
  - `https://ladybird.org/posts/windows-alpha/` (`Wed, 30 Dec 2026`, 30 December, by `Andreas Kling` on `ladybird.org`): native Windows alpha (`2026.53.0`) alongside macOS and Linux, using Direct3D rendering, GPU video decoding, and process sandboxing.
  - `https://www.jonathanlhuang.com/llms/` (`datetime="2026-12-29"`, 29 December, by `Jonathan Huang` on `jonathanlhuang.com`): interactive guide from bigram tables through tokenization, embeddings, Transformer self-attention, and causal masking.
  - `https://trinkle23897.github.io/beating-neural-nets/` (`datetime="2026-12-24"`, 24 December, 7 days before `2026-12-31`, by `Jiayi Weng` on `trinkle23897.github.io`): agent-written pure Python heuristics reaching `66.0%` top-1 ImageNet accuracy without neural networks or gradient descent, plus Atari, MuJoCo, and 19x19 Go results.
  - `https://chrs.wales/posts/rss-is-the-best-social-media-networkplatformprotocol,-heres-why.html` (`29 December 2026`, by `Chrs56k` on `chrs.wales`): essay on personal RSS feed readers versus algorithmic social feeds.
- Commons photo check via the Wikimedia Commons API (`File:Richard Stallman - Fête de l'Humanité 2014 - 010.jpg`) and visual inspection of the 960px thumbnail: `Artist` is `Thesupermat`, `LicenseShortName` is `CC BY-SA 3.0` (`Creative Commons Attribution-Share Alike 3.0`, matching `"Photo: Thesupermat, CC BY-SA 3.0, via Wikimedia Commons"`), standard `960px` `thumb.wikimedia.org` URL with query parameters stripped, and the photograph shows Richard Stallman speaking into a microphone at the 2014 Fete de l'Humanite, matching the alt text.
- Throwaway worktree verification at `24c2b12`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (318 tests, including the five new `2026-12-31-reading-list` checks) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/web-reader-2026-12-31` exits 0 (`6e5d242a3d6c4ae23f10b35ed1a8f0cf5d8314a7`).
