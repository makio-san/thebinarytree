---
title: Reading list for 4 December
date: 2026-12-04
summary: Five pieces on how things get checked and chosen, from a proof run by a machine to a language picked by a Pentagon tender.
---

Five pieces from 3 December. Three go back to where programming came from, one asks what a proof is worth when nobody has read it, and one shows a company moving its whole network to new cryptography in a year.

## How do mathematicians verify a proof? Developments in AI are disrupting a centuries-old process

*Courtney Gibbons, on The Conversation, 3 December*

A mathematician walks through how a proof is normally checked: by the author the next day, by co-authors, by referees, and in the open on arXiv. Against that she sets an AI-assisted proof of a generalization of the Riemann hypothesis, announced on 20 November, which the [Lean](node:lean) and Mathlib communities checked within a day, though its author says he does not fully understand it. Her point is that a checked proof is not yet an explained one: "Now we know it's true. But we still have a lot more homework to do to understand the mathematics of why." The article is licensed CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/how-do-mathematicians-verify-a-proof-developments-in-ai-are-disrupting-a-centuries-old-process-298073)

## Paleocomputing, part 3: Two Adas, building programming languages that never existed, from the specifications of a Pentagon tender

*Timur Tukaev, on the Ænix blog, 3 December*

In 1979 the US Department of Defense chose between two finalists code named Green and Red, and Green became [Ada](node:ada). Tukaev tells the story of the tender, from the Strawman to Steelman requirements to the reviews of the four colour coded designs, then builds compilers for both finalists from their original specifications and writes a small operating system in the losing Red. His finding is that Ada spent decades adding what Red had from the start. Long, but it rewards the time. [Read it on blog.aenix.io](https://blog.aenix.io/paleocomputing-part-3-two-adas-red-and-green-adb05de20262)

## The Machine That Can Imitate Any Machine

*Thiago Nogueira, on Medium, 3 December*

![Betty Jennings and Frances Bilas setting up ENIAC's panels in 1946](https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Two_women_operating_ENIAC_%28full_resolution%29.jpg/960px-Two_women_operating_ENIAC_%28full_resolution%29.jpg "Photo: U.S. Army, public domain, via Wikimedia Commons")

The second part of a six part series goes from Turing's 1936 paper to the first stored programs. It builds a [Turing machine](node:turing-machine) that adds two numbers in five rules, explains why the universal machine is where software comes from, and gives [Church](node:lambda-calculus) his due. It is careful with the record: the Poles broke Enigma first, Turing designed the [Bombe](node:bombe) but not Colossus, and [ENIAC](node:eniac) was programmed with cables by six women before the [stored program](node:stored-program) idea of the [EDVAC](node:edvac) report. [Read it on Medium](https://medium.com/@pablicio/the-machine-that-can-imitate-any-machine-703d5b6b95ec)

## Every New Language Was Going to Kill Java. What Happened?

*Somanshu Mahajan, on Medium, 3 December*

A short history of [Java](node:java), from the Oak language of Sun's Green Project in 1991 and its renaming in 1995, through the enterprise years, Java 5 in 2004 and the functional turn of Java 8 in 2014. Along the way it looks at the languages that were meant to replace it, from [Kotlin](node:kotlin) on Android to [Go](node:go) and [Rust](node:rust) in the cloud, and argues that Java survived by changing slowly instead of starting again. [Read it on Medium](https://medium.com/@somanshumahajan/every-new-language-was-going-to-kill-java-what-happened-1461a46eeb89)

## Cloudflare will be fully post-quantum in 2027

*JP Aumasson, Mari Galicer, Sharon Goldberg and John Graham-Cumming, on the Cloudflare blog, 3 December*

After the US government's joint statement on 2 December, Cloudflare brings its own [post-quantum](node:post-quantum) deadline forward from 2029 to 2027. The useful part is the reasoning: encryption was moved first because recorded traffic can be broken later, while authentication could wait, until faster research made waiting risky. It recounts the company's work since 2016, from post-quantum [TLS](node:tls) to certificates built on [Merkle trees](node:merkle-tree). It is a company announcement, and reads as one in places. [Read it on blog.cloudflare.com](https://blog.cloudflare.com/project-quantum-leap/)
