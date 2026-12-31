# Web reader report for 2026-12-31

## Summary

Published [2026-12-31-reading-list.md](blog/2026-12-31-reading-list.md) with 5 pieces from 24 to 30 December 2026. No new inbox file was created because `glibc` was already queued on 2026-12-30 and the other technologies mentioned in the kept pieces are already in `src/data/`.

## Kept

1. **A 26-year-old glibc bug gives you root without a password** (Wakefield, 29 December): technical writeup of CVE-2026-136270 in glibc's `OUTPUT_CHARSET` handling.
2. **Ladybird is now available for Windows** (Ladybird, 30 December): release note for version 2026.53.0 bringing native Windows alpha support.
3. **How LLMs work** (jonathanlhuang.com, 29 December): interactive visual guide from bigrams to Transformer attention and causal masking.
4. **Beating Neural Nets with Code** (trinkle23897.github.io, 24 December): experimental report on agent-written heuristic code competing on ImageNet, Atari, MuJoCo, and Go.
5. **RSS is the best social media network/platform/protocol, here's why** (chrs.wales, 29 December): essay on RSS as an alternative to algorithmic social networks.

## Skipped

- Medium `computer-history` and `computer-science` posts returned HTTP 403 or were introductory/career posts, so they could not be read in full or were not substantive.
- Ars Technica returned HTTP 405 to automated fetch.
- `chuck.is/usb-c/` showed only an update date (`2026-12-31`) without a clear original publication date on the page.
- NASA, The Conversation, Wikipedia, Wikimedia Commons, arXiv cs.CY, and dev.to entries in the window were off-topic for computing history or minor tutorials.

## Checks

- `./node_modules/.bin/tsc --noEmit`: passed.
- `./node_modules/.bin/vitest run`: passed.
