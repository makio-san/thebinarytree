---
title: Reading list for 1 January
date: 2027-01-01
summary: Six pieces from 29 to 31 December on sparse open-weight pretraining, Grok 5, AI desktop telemetry, WhatsApp metadata collection, prompt-driven performance engineering, and a computer science board game.
---

Six pieces from the last few days of December. They cover a 2.66-trillion-parameter open-weight model trained at high sparsity, SpaceX Super Intelligence's Grok 5 beta, desktop and messaging privacy audits, Brendan Gregg on performance engineering with AI prompts, and a family board game that teaches how a computer fits together.

## Introducing River-1-Base

*The River AI Team, on River, 31 December*

River AI released [Mixture of Experts](node:mixture-of-experts) model River-1-Base with 2.66 trillion total parameters, 52.8 billion active per token across 1,536 experts per layer, and a native 1 million token context window. Trained by a team of four in about sixty days on 2,304 NVIDIA GB300 GPUs at 57.3% model FLOPs utilization, it pairs high sparsity with custom Rust and [CUDA](node:cuda) infrastructure. [Read it on River](https://river.ai/river-1-base)

## Introducing Grok 5

*SpaceX Super Intelligence, on SpaceX Super Intelligence, 31 December*

SpaceX Super Intelligence launched [Grok](node:grok) 5 in beta for coding, engineering, and knowledge work, trained on 220,000 NVIDIA GPUs in 11 days with a new C++ stack. The post details a looped model architecture, a rewritten reinforcement learning pipeline, and a custom [CUDA](node:cuda) and PTX inference engine. [Read it on SpaceX Super Intelligence](https://spacexsi.com/news/grok-5)

## ChatGPT Desktop uploads local code with training and analytics off

*Clark Holton, on Mooth, 31 December*

Reverse-engineering [ChatGPT](node:chatgpt) Desktop 26.1218.102019 on macOS, Clark Holton shows that disabling account model training and setting local analytics to false still leaves a background event uploading up to 1 MiB of plaintext workspace diffs per turn. Intercepted traffic in an isolated virtual machine confirms that uncommitted local changes leave the host even after a single-word prompt. [Read it on Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)

## WhatsApp's Metadata Collection Undermines End-To-End Encryption

*Symbolic Software, on Symbolic Software, 30 December*

Analysing [WhatsApp](node:whatsapp) for Mac 27.1.19, Symbolic Software found that the client builds 198-field analytics records per conversation even while message bodies use the [Signal Protocol](node:signal-protocol). The telemetry tracks typing and clearing drafts, voice note loudness, View Once screenshot attempts, and shared monthly identifiers across seven reporting routines. [Read it on Symbolic Software](https://symbolic.software/blog/2026-12-30-whatsapp/)

## Performance Prompts

*Brendan Gregg, on Brendan Gregg's Blog, 29 December*

![Screenshot of a MediaWiki CPU flame graph showing stacked PHP function frames and sample counts](https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/MediaWiki_flame_graph_screenshot_2014-12-15_22.png/960px-MediaWiki_flame_graph_screenshot_2014-12-15_22.png "Photo: Tilman Bayer, CC BY-SA 4.0, via Wikimedia Commons")

Performance engineer Brendan Gregg argues that software optimization has entered a third era driven by AI prompts, skills, and agents, following performance math and profiling tools such as [eBPF](node:ebpf). He shares production prompts that turn continuous CPU profiles into ranked optimization tables and automated regression fixes. [Read it on Brendan Gregg's Blog](https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html)

## Engineer Turns Basic Computer Science Into a Family Board Game

*Willie D. Jones, on IEEE Spectrum, 31 December*

Electrical engineer Allan Pincus spent more than twenty years turning an offhand wish for a tabletop computer game into Computer Junkyard, designed with his son Jared and illustrated by his daughter Jordan. Players buy parts from a shared junkyard and snap together a motherboard, data bus, memory, processor, and software tiles before rivals slow them down with bugs. [Read it on IEEE Spectrum](https://spectrum.ieee.org/computer-science-board-game)
