---
title: Reading list for 31 December
date: 2026-12-31
summary: Five pieces from 24 to 30 December on a 26-year-old glibc bug, Ladybird on Windows, how language models work, pure Python beating neural nets, and RSS as a calmer web.
---

Five pieces from the last week. They cover a 26-year-old privilege escalation bug in the GNU C Library, a native Windows alpha of the Ladybird browser, a visual walkthrough of language models, an experiment where heuristic code outperforms early deep networks, and a case for reading the web through RSS.

## A 26-year-old glibc bug gives you root without a password

*Yigit Colakoglu, Toon Kling, Ozgun Kultekin, and Taha Biyikli, on Wakefield, 29 December*

![Richard Stallman, founder of the GNU Project, speaking at the Fête de l'Humanité in 2014](https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Richard_Stallman_-_F%C3%AAte_de_l%27Humanit%C3%A9_2014_-_010.jpg/960px-Richard_Stallman_-_F%C3%AAte_de_l%27Humanit%C3%A9_2014_-_010.jpg "Photo: Thesupermat, CC BY-SA 3.0, via Wikimedia Commons")

Researchers at Wakefield trace a local root vulnerability introduced in the [GNU Project](node:gnu-project) C library in 1999, when the `OUTPUT_CHARSET` environment variable was added without sanitising it for setuid programs. Combined with UTF-7 encoding in `su` error messages, attacker-controlled input reaches `fprintf` as a format string and yields a root shell on major [Linux](node:linux) distributions. [Read it on Wakefield](https://wakefield.co/research/glibc-local-privilege-escalation)

## Ladybird is now available for Windows

*Andreas Kling, on Ladybird, 30 December*

The independent [Ladybird](node:ladybird) browser project has shipped its first native Windows alpha alongside its existing macOS and [Linux](node:linux) builds. The Windows port uses the same browser engine, renders pages with [Direct3D](node:direct3d), decodes video on the GPU, and runs web content inside a sandbox. [Read it on ladybird.org](https://ladybird.org/posts/windows-alpha/)

## How LLMs work

*Jonathan Huang, on jonathanlhuang.com, 29 December*

Starting from a simple bigram probability table, Jonathan Huang builds up the mechanics of [Large Language Models](node:llm) through interactive visualizations and small code examples. The guide walks through tokenization, embeddings, self-attention in a [Transformer](node:transformer), and causal masking, explaining why prompt structure affects what a model can attend to. [Read it on jonathanlhuang.com](https://www.jonathanlhuang.com/llms/)

## Beating Neural Nets with Code

*Jiayi Weng, on trinkle23897.github.io, 24 December*

Jiayi Weng reports experiments in which coding agents write pure Python heuristics, with no neural networks or gradient descent, to compete on classic benchmarks. On [ImageNet](node:imagenet), the generated policy reached 66.0% top-1 accuracy, ahead of [AlexNet](node:alexnet) and close to [ResNet](node:resnet), alongside strong results on Atari, MuJoCo, and 19x19 Go after [AlphaGo](node:alphago). [Read it on trinkle23897.github.io](https://trinkle23897.github.io/beating-neural-nets/)

## RSS is the best social media network/platform/protocol, here's why

*Chrs56k, on chrs.wales, 29 December*

Contrasting algorithmic feeds with personal feed readers, the author argues that [RSS](node:rss) restores a humane pace to reading online. By following friends and independent blogs directly, readers avoid engagement traps while keeping control of what reaches their screen. [Read it on chrs.wales](https://chrs.wales/posts/rss-is-the-best-social-media-networkplatformprotocol,-heres-why.html)
