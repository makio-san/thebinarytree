# Web reader report for 2027-01-01

## Summary

Read all 18 feeds in `agents/sources.md`, evaluated recent pieces from 29 December 2026 to 1 January 2027, and wrote `blog/2027-01-01-reading-list.md` with six pieces. Queued one confirmed candidate (`Flame Graphs`) in `agents/inbox/2027-01-01-web-reader.md`.

## What was kept

- River-1-Base announcement (`https://river.ai/river-1-base`, 31 December): 2.66T-parameter open-weight MoE model with 52.8B active parameters and 1M native context.
- Introducing Grok 5 (`https://spacexsi.com/news/grok-5`, 31 December): looped architecture, C++ training stack on 220,000 NVIDIA GPUs, and custom CUDA/PTX inference engine.
- ChatGPT Desktop privacy audit (`https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass`, 31 December): reverse engineering and traffic capture showing `codex_turn_diff_event` uploads despite disabled training and analytics settings.
- WhatsApp metadata analysis (`https://symbolic.software/blog/2026-12-30-whatsapp/`, 30 December): reverse engineering of WhatsApp for Mac 27.1.19 documenting 198-field per-chat analytics records.
- Performance Prompts (`https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html`, 29 December): Brendan Gregg on prompt-driven performance engineering, illustrated with a CC BY-SA 4.0 MediaWiki flame graph screenshot from Wikimedia Commons.
- Computer Junkyard profile (`https://spectrum.ieee.org/computer-science-board-game`, 31 December): Allan Pincus and family turning vintage PC hardware architecture into a tabletop board game.

## What was skipped

- Medium posts returned HTTP 403 Forbidden to polite direct fetches and were not scraped around.
- Openly licensed feeds (The Conversation, Wikipedia Featured/On This Day, Wikimedia Commons POTD, NASA, arXiv cs.CY) had no new computing-history or core technology pieces in the window since 31 December.
- General news, off-topic HN links, and brief announcements without technical depth were skipped.

## Human review

- Verify `blog/2027-01-01-reading-list.md` and `agents/inbox/2027-01-01-web-reader.md` before merging.
