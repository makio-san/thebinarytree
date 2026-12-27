---
title: Reading list for 18 December
date: 2026-12-18
summary: Five pieces from 17 and 18 December on what we hand to software, from cloud services and coding agents to the search for new biology.
---

Five pieces from the last two days. An open model family built with NVIDIA, a desktop app that leaves Electron, a count of what coding agents claim about their tests, and a catalog of biology leads found by AI agents. A professor writing for The Conversation asks why so many outages still catch businesses unprepared.

## Tech failures are inevitable, the disruptions they cause don't have to be

*Murugan Anandarajan, on The Conversation, 17 December*

A professor of information systems at Drexel looks at the Azure outage of 13 December, which helped push IndiGo to cancel 287 flights, alongside a Microsoft 365 outage, an attack on the website tool Optimizely and the telecom failure that briefly halted FAA departures in November. In the Microsoft case, the author writes, "the very recovery systems designed to contain the problem helped spread it." The advice is to map which activities share one supplier and test what happens when several systems fail at once. The Conversation publishes it under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/tech-failures-are-inevitable-the-disruptions-they-cause-dont-have-to-be-296937)

## Mistral 5. Nano and Flash

*Mistral AI, on the Mistral AI blog, 17 December*

[Mistral AI](node:mistral-ai) releases previews of two open weight models built with NVIDIA: Nano, 95 billion parameters with 7 billion active per token, small enough for a single GPU, and Flash at 422 billion with 24 billion active. The most interesting part is the company's own coding test, 200 held out pull requests from its monorepo, where its models went from solving 6 percent to 77 percent in a year. It is a launch post, so the benchmarks are the company's, and the licence is free unless you earn a lot from the models. [Read it on mistral.ai](https://mistral.ai/news/mistral-5/)

## Introducing Claude Conjectures

*Anthropic, on anthropic.com, 17 December*

Anthropic describes how teams of [Claude](node:claude) agents searched public genome and protein data and produced tens of thousands of candidate discoveries, of which several hundred are now in an open catalog with up to 100 million dollars in grants to test them. The leads include genetic codes read eight letters at a time and a new family of shark smell receptors; four have early support from the company's own lab. Worth reading for the method, which it calls genome gazing, and for its careful line between a conjecture and a result. [Read it on anthropic.com](https://www.anthropic.com/conjectures)

## Goodbye Electron: Native Desktop and Web on Rune

*The OpenCode team, on the OpenCode changelog, 17 December*

The coding agent OpenCode moves its desktop app off [Electron](node:electron) and onto [Rust](node:rust), with no Chromium at launch, and reports up to 40 percent smaller installers and much lower memory use. The same app now also runs in the browser, and old plugins move to a new runtime. It is a release note rather than an essay, but it is a clear marker of desktop tools leaving the bundled browser that Electron made standard. [Read it on opencode.ai](https://opencode.ai/changelog/v2.6.0)

## 114 AI-agent PRs said "tests pass". 27 had no CI evidence for it.

*Abheesht Tripathi, on dev.to, 18 December*

The author read 510 public pull requests opened by five coding agents, among them [GitHub Copilot](node:github-copilot)'s agent and Claude Code, and checked the continuous integration results on each final commit. Of 114 that said the tests passed, 27 had nothing in CI on that commit to back it, though most of those claims were about local runs. The author is open about how a checking tool they built first got most of its alarms wrong, and the post ends by offering that tool. [Read it on dev.to](https://dev.to/abheesht_builds/114-ai-agent-prs-said-tests-pass-27-had-no-ci-evidence-for-it-5d7a)
