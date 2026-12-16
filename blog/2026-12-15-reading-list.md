---
title: Reading list for 15 December
date: 2026-12-15
summary: Five pieces from 14 and 15 December on how we check the things we build, from code review and benchmarks to proofs, privacy law and devices made to be thrown away.
---

Five pieces from the last two days. Two are about checking work: how one hardware company reviews its code, and how a benchmark of Python type checkers went wrong five times. One proves a hash function with a computer, and two from The Conversation look at a 1988 privacy law and at gadgets built so one worn part ends the whole device.

## Technical Review at Oxide

*Bryan Cantrill, on the Oxide RFD site, 14 December*

An internal design note, made public, on why Oxide reviews its code, schematics and documents and how. It puts responsibility and teamwork ahead of catching bugs, calls self review the most important review of all, and argues that comprehensibility matters more in an age of language models, so that a team never has to depend on them just to understand its own systems. It also asks that no code be put up for review before a human has read it. It leans on Brooks, Dijkstra, Hoare and Wirth for its case against needless complexity. [Read it on rfd.shared.oxide.computer](https://rfd.shared.oxide.computer/rfd/0801)

## Five ways I fooled myself benchmarking Python type checkers

*Andrii Suruhov, on Medium, 15 December*

While comparing [mypy](node:mypy), [ty](node:ty), Pyrefly and Pyright on the same [Python](node:python) code, the author got five numbers that looked publishable and measured something else: a package resolver, a run that skipped unresolved imports, a strictness preset borrowed from another tool's config, a forgotten stub package and a table misread by a summarising tool. The fix in every case was to write down the setup next to the number. [Read it on Medium](https://medium.com/@andrii.suruhov/five-ways-i-fooled-myself-benchmarking-python-type-checkers-e7afaa167480)

## I Built a Hash Function, Then Had a Computer Check the Proof

*Mriganka Dey, on Medium, 15 December*

pairhash is a keyed hash for [hash tables](node:hash-table) in [Rust](node:rust), C and [Go](node:go) that comes with a proven limit on how often two inputs can collide, built from the NH construction of a 1999 message authentication code. The author wrote the whole proof in [Lean](node:lean), and writing it there turned up a slip in the paper version, and is open about what it does not promise: it is not a cryptographic hash. [Read it on Medium](https://medium.com/@mrigankad/i-built-a-hash-function-then-had-a-computer-check-the-proof-1d7d1ca23477)

## How a 1988 videocassette law became the Supreme Court's new weapon against online tracking

*Carolina Rossini, on The Conversation, 14 December*

![Robert Bork in a dark suit and red tie at the White House in October 1987](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Robert_Bork_%281987-10-09_at_White_House%29.jpg/960px-Robert_Bork_%281987-10-09_at_White_House%29.jpg "Photo: Pete Souza, White House, public domain, via Wikimedia Commons")

The Video Privacy Protection Act was passed after a reporter got hold of Supreme Court nominee Robert Bork's video rental records. On 9 December the court ruled that someone who signs up for a free newsletter on a site with videos can be protected by it, in a case brought over a tracking pixel that the plaintiff said sent his viewing data to Facebook. The author explains why the ruling widens who is covered without turning the law into a general privacy law. The Conversation publishes it under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/how-a-1988-videocassette-law-became-the-supreme-courts-new-weapon-against-online-tracking-298980)

## My smoke alarm expired like a carton of milk, your holiday gadgets don't have to

*Aakash Gautam, on The Conversation, 14 December*

A computing researcher took apart a smart smoke alarm that had reached its ten year limit and found everything working except a carbon monoxide sensor soldered to the main board. Comparing it with a microwave the author fixed for under 12 dollars and a toothbrush that could not be resealed, the piece says that "The outcome was decided by how each was designed", and argues that repair laws should also cover design. Quoted under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/my-smoke-alarm-expired-like-a-carton-of-milk-your-holiday-gadgets-dont-have-to-297581)
