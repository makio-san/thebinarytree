---
title: Generative models and the network toolbox
date: 2026-12-12
summary: Since 11 December the tree grew from 1,419 to 1,451 nodes, with the ideas behind today's image and video generators, the tools people use to look inside a network, and the connectors and standards in everyday devices.
---

Since the last tree update, on 11 December, 32 nodes have reached the tree, and it now has 1,451 across 20 lineages. Almost half of them fill gaps in two places: the frontier lineage, where machine learning lives, and security.

## How machines learned to generate

The new entries trace a line from physics to video. The [Hopfield network](node:hopfield-network) of 1982 recalled stored patterns by settling into low points of an energy function, a method John Hopfield took from spin glasses. The [variational autoencoder](node:variational-autoencoder) of Diederik Kingma and Max Welling, from 2013, encoded each input as a distribution and so became a generative model. The [diffusion model](node:diffusion-model) followed in 2015, learning to undo a process that slowly adds noise; the 2020 work of Jonathan Ho, Ajay Jain and Pieter Abbeel made it practical.

[CLIP](node:clip), from February 2021, trained an image encoder and a text encoder together, which is what lets words steer an image generator. [Sora](node:sora) put a diffusion transformer to work on video in 2024. OpenAI shut it down in 2026, the app in April and the API in September.

Around these sit [GPT-2](node:gpt-2), released in stages through 2019, and the [neural scaling laws](node:neural-scaling-laws) of January 2020, which showed loss falling as a smooth power law of size, data and compute. Two applied results close the set. [GraphCast](node:graphcast) makes a ten day weather forecast in under a minute. [AlphaEvolve](node:alphaevolve), from May 2025, found a way to multiply 4 by 4 complex matrices with 48 scalar multiplications, beating Strassen's 1969 method in that setting. Older and plainer, [XGBoost](node:xgboost) was behind many winning entries in machine learning competitions in the mid 2010s.

## Looking inside the network

The security and network lineages gained the standard toolbox. [Nmap](node:nmap) appeared in Phrack in September 1997 and finds hosts and services by reading replies to its packets. [Wireshark](node:wireshark), announced as Ethereal in 1998, decodes every protocol layer it captures. [Metasploit](node:metasploit), started by H. D. Moore in 2003, runs exploit code for penetration testers. [GNU Privacy Guard](node:gnupg) has followed OpenPGP since 1999, and [C2PA](node:c2pa) signs records of how an image or video was made. On the other side is [ILOVEYOU](node:iloveyou), the May 2000 email worm whose author saw the charges against him dropped, because the Philippines had no law against hacking.

## Plugs and standards

Several entries are things people touch every day. [USB-C](node:usb-c), specified in August 2014, replaced three older plugs. [Qi](node:qi) charges a phone laid on a pad and dates from 2010. [E Ink](node:e-ink) holds an image without power and went into the Kindle and the Kobo. [Thread](node:thread-protocol) gives each smart home sensor its own IPv6 address and now carries Matter.

## The rest

- Languages and the web: [virtual threads](node:java-virtual-threads) in Java 21, [Ruff](node:ruff), the JavaScript [Temporal](node:temporal-js) API, [WebAssembly 3.0](node:wasm-3) and [Web Components](node:web-components).
- Systems: [Hyper-V](node:hyper-v), [Tizen](node:tizen), [Nix](node:nix), [MariaDB](node:mariadb) and [FFmpeg](node:ffmpeg).
- Hardware and networks: the [RP2040](node:rp2040), Raspberry Pi's first own chip, and [FidoNet](node:fidonet), which carried mail between bulletin boards from 1984.
