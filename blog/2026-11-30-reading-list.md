---
title: Reading list for 30 November
date: 2026-11-30
summary: Five pieces on what security and speed really cost, from a family passcode and a European email law to quantum circuits and a cache that misses.
---

Five pieces from the last weekend of November. Each one counts a cost that is easy to skip: the check a scammer cannot pass, the law that comes with a cheap inbox, the gates a quantum attack would need, and the slot a block of memory is allowed to sit in.

## Your family should have a shared two-factor authentication code

*Terence Eden, on Terence Eden's Blog, 29 November*

Eden turns the codes of a [two-factor](node:two-factor) authenticator app into a family password: everyone scans the same secret, and a caller proves who they are by reading half of the current code. He is just as clear about what it does not stop, from a stolen phone to a person in the middle passing the code along. [Read it on Terence Eden's Blog](https://shkspr.mobi/blog/2026/11/your-family-should-have-a-shared-two-factor-authentication-code/)

## Why I can't sell you a €1 email inbox

*Jannis Fedoruk-Betschki, on his blog, 29 November*

A small European host built a cheap [email](node:email) service on an open source mail server with [IMAP](node:imap) and [POP3](node:pop3), then found that EU law puts any public email provider in the same class as a phone network. One inbox sold would bring the whole company under the NIS2 security rules, and he explains why that keeps small providers out. [Read it on jannis.io](https://www.jannis.io/why-i-cant-sell-you-a-eur1-email-inbox/)

## When Cryptography Becomes Economic Warfare: PNP and the World Between P ≠ NP and P = NP

*Ross Tramontano, on Medium, 29 November*

A follow up to his piece on [one-time pads](node:one-time-pad) for a world where [hard problems](node:cook-levin) fall. This one imagines a slower decline, with [RSA](node:rsa) broken first and other schemes later, and asks how to make breaking a message cost more than it is worth. He keeps the pad's guarantees carefully apart from the computational parts. [Read it on Medium](https://medium.com/@rosstramontano/when-cryptography-becomes-economic-warfare-pnp-and-the-world-between-p-np-and-p-np-21469507c4d5)

## From one point addition to a Shor estimate for secp256k1

*Monit Sharma, on Medium, 30 November*

A careful estimate of what [Shor's algorithm](node:shor-algorithm) would need to break the [elliptic curve](node:ecc) used by Bitcoin, built from circuits submitted to an open benchmark. The author shows why a point addition that looks cheap gets dearer once the added point is chosen by a quantum register, and counts failures rather than assuming them away. [Read it on Medium](https://medium.com/@_monitsharma/from-one-point-addition-to-a-shor-estimate-for-secp256k1-dea80fc7b6a9)

## Why a CPU Cache Can Miss When the Data Fits

*Batuhan Ayrıbaş, on Medium, 30 November*

A small worked example of conflict misses in a [CPU cache](node:cpu-cache): two blocks that fit with room to spare can still evict each other on every read if the placement rule sends them to the same slot. Short traces and a few lines of Python show how two way and four way associativity fix it. [Read it on Medium](https://medium.com/@batuhanayrba/why-a-cpu-cache-can-miss-when-the-data-fits-065bbe0fc0ae)
