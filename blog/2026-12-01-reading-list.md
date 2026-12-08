---
title: Reading list for 1 December
date: 2026-12-01
summary: Four pieces that read the fine print, from a language's first numbered release to what a model licence, a tool list and a complexity proof really promise.
---

Four pieces from the turn of the month. Each one looks past a headline word, whether it is "fast", "open", "free" or "broken", to what is actually there.

## Roc version 0.1.0, eight years in the making

*Richard Feldman, on his blog, 30 November*

Feldman tells how Roc grew from 2018 sketches inspired by Elm into a first numbered release, through a full compiler rewrite that ended this year. It infers types without annotations in the tradition of [ML](node:ml) and [Haskell](node:haskell), builds native programs or [WebAssembly](node:wasm), and in his benchmarks a pure functional compressor stays within a few percent of a tuned C library. [Read it on rtfeldman.com](https://rtfeldman.com/roc-0.1.0)

## What a P vs NP Proof Would Mean for Bitcoin

*Margo Kholostova, on Medium, 1 December*

A patient answer to the rumour that [Bitcoin](node:bitcoin) is about to fall. Starting from [Cook's 1971 result](node:cook-levin), it explains why even a proof that P is not NP would not make keys safe, why a fast way to factor would hit [RSA](node:rsa) but not [elliptic curves](node:ecc), and why [Shor's algorithm](node:shor-algorithm) is the only threat with a roadmap. It ends with how to tell which coins have their public keys exposed. [Read it on Medium](https://medium.com/@margokholostova/what-a-p-vs-np-proof-would-mean-for-bitcoin-89a1b9a10c73)

## I Audited 25 Official MCP Servers. Their Tool Schemas Burn 311,658 Tokens Before Prompt Zero.

*Prince Jain, on Medium, 1 December*

A measured look at how much context the tool descriptions of [Model Context Protocol](node:model-context-protocol) servers take before a user types anything. The number of tools turns out to predict little: large output schemas and shared definitions copied into every tool account for most of the weight, and a few schemas break some clients outright. The scanner he used is his own, and the article says so. [Read it on Medium](https://medium.com/@prince.sh/i-audited-25-official-mcp-servers-their-tool-schemas-burn-311-658-tokens-before-prompt-zero-1e2f16e129e4)

## Open Source and Open Weight Are the Same Thing. Or Are They?

*Hiruka Devendra, on Medium, 1 December*

A clear short guide to two words that get swapped. An open weight model gives you the trained numbers, while the Open Source Initiative's 2024 definition for AI also asks for the training code and enough about the data to rebuild it. The author shows with [Llama](node:llama) and others that the licence file, not the label, decides what you may build, and links the definition back to the [Open Source Definition](node:open-source-definition). [Read it on Medium](https://medium.com/@hirukadeven/open-source-and-open-weight-are-the-same-thing-or-are-they-a253a986ab83)
