---
title: Reading list for 3 December
date: 2026-12-03
summary: Five pieces on names and keys, from how artificial intelligence got its name to what a week of cryptography news means for the curves most of the internet relies on.
---

Five pieces from the first days of December. Three of them read the same week of cryptography news from different seats, and two look at words and tools that people stopped questioning.

## Where the name artificial intelligence came from and why super intelligence is something else altogether

*Ambuj Tewari, on The Conversation, 2 December*

![John McCarthy, white haired and bearded, in black rimmed glasses](https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/John_McCarthy_Stanford.jpg/960px-John_McCarthy_Stanford.jpg "Photo: null0, CC BY-SA 2.0, via Wikimedia Commons")

Seventy years after the [Dartmouth Workshop](node:dartmouth-workshop), a statistician traces how John McCarthy chose "artificial intelligence" to set his work apart from Wiener's [cybernetics](node:cybernetics), while Turing and British researchers said machine intelligence and Newell and Simon preferred complex information processing. He then explains why superintelligence names a hypothetical level, not the field of [AI](node:ai). The article is licensed CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/where-the-name-artificial-intelligence-came-from-and-why-super-intelligence-is-something-else-altogether-294632)

## What to Make of the NSA Advisory

*Filippo Valsorda, on his blog, 2 December*

A cryptography engineer reads the NSA's call for an immediate move to [post-quantum](node:post-quantum) cryptography line by line. His reading is that 256-bit [elliptic curves](node:ecc), including the Curve25519 family, are the ones in doubt, that [RSA](node:rsa) and P-384 can serve as a stopgap, and that [ML-KEM](node:ml-kem) and ML-DSA are where to go now, starting with hybrid key exchange. [Read it on words.filippo.io](https://words.filippo.io/nsa-advisory/)

## Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth

*Jason A. Donenfeld, on the WireGuard mailing list, 2 December*

The author of [WireGuard](node:wireguard) answers the same news in a short note to its users. A 256-bit pre-shared key leaves the protocol resting on [ChaCha20](node:chacha20) rather than on a curve, and he has begun work on a versioned v2, while admitting that elliptic curves were an ergonomic sweet spot that post-quantum primitives do not yet match. [Read it on lists.zx2c4.com](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html)

## Cryptopocalypse

*Ben Recht, on arg min, 1 December*

Written the day before the NSA advisory, a sharp and openly angry account of a week of rumours that AI labs had broken encryption. Recht goes back to [Shor's algorithm](node:shor-algorithm) and the [quantum](node:quantum) computers it still waits for, and argues that the paper that ended the rumours was a theory result far too large to run. Read it next to the two pieces above, which take a more worried view. [Read it on argmin.net](https://www.argmin.net/p/cryptopocalypse)

## ty 1.0

*Charlie Marsh, on the Astral blog, 1 December*

The team behind uv and Ruff releases a [Python](node:python) type checker and language server written in [Rust](node:rust), built so an editor sees results almost as you type. The post shows its inference catching a misspelled dictionary key that other checkers miss, and gives adoption and speed figures from Astral's own measurements. [Read it on astral.sh](https://astral.sh/blog/ty-1.0)
