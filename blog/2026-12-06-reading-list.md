---
title: Reading list for 6 December
date: 2026-12-06
summary: Four pieces from 2 and 3 December on old ideas that came back, from CGI to Laravel, Wirth's Oberon, threadless actors and a warning about elliptic curves.
---

Four pieces from 2 and 3 December. Each one starts from something old: a web standard of 1993, a workstation of the 1980s, a paper of 1973, and the curves under most of today's encryption.

## Laravel Is Now in Rust and Go. The Story Starts in 1993

*Thiago Nogueira, on Medium, 2 December*

Taylor Otwell put out betas of Laravel in Rust and in Go one day apart, and Nogueira uses the news to retell thirty years of web frameworks: [CGI](node:cgi) and Perl scripts, [PHP](node:php) inside the HTML, [Spring](node:spring) against heavy J2EE, [Rails](node:rails) and [Django](node:django) in 2005, then [Node.js](node:nodejs) and [Laravel](node:laravel) itself. He keeps the vendor's speed claim apart from measured fact, and marks his closing guess about where frameworks go as opinion. [Read it on Medium](https://medium.com/@pablicio/laravel-is-now-in-rust-and-go-the-story-starts-in-1993-661cd346f252)

## Paleocomputing, part 1: Wirth's processor, Project Oberon, a new architecture in QEMU and KubeVirt, and running it in Cozystack and K8s

*Timur Tukaev, on the Ænix blog, 3 December*

![A Ceres 2 workstation from ETH Zurich, a beige tower with a floppy drive and the name Ceres on its front](https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/ETH-BIB-Ceres_2_Workstation-ETHZ_INFK_0073_b.tif/lossy-page1-960px-ETH-BIB-Ceres_2_Workstation-ETHZ_INFK_0073_b.tif.jpg "Photo: ETH-Bibliothek, Stephan Bösch, CC BY-SA 4.0, via Wikimedia Commons")

The first part of the series whose later parts rebuilt the losing Ada designs. Tukaev explains why [Oberon](node:oberon), the language and system Wirth and Gutknecht wrote for the Ceres workstation, still fits in one head, then runs Wirth's own [Verilog](node:verilog) processor in a browser, in [QEMU](node:qemu) and in [Kubernetes](node:kubernetes). Along the way he measures what bounds checks cost, finds that most of them are really null pointer checks, and owns up to every number he first got wrong. [Read it on blog.aenix.io](https://blog.aenix.io/paleocomputing-part-1-wirths-processor-and-project-oberon-5aba1a88e68a)

## An OS with no threads: The Actor Model

*Tim Misiak, on TimDbg, 3 December*

Misiak is writing a hobby operating system in [Rust](node:rust) where everything is an [actor](node:actor-model), the idea from Hewitt, Bishop and Steiger's paper of 1973, in the style that [Erlang](node:erlang) showed could run large systems. With no shared memory, no locks and handlers that must finish quickly, any module can be swapped while the system runs without losing its state. A clear account of what threads cost and what giving them up costs in turn. [Read it on timdbg.com](https://www.timdbg.com/posts/dbgos-actor-model/)

## NSA Urging Rapid Transition to Post-Quantum Cryptography

*Bruce Schneier, on Schneier on Security, 3 December*

Schneier reads the NSA's new advice between the lines. The agency asks systems to flag every curve but P-384 and P-521, and EdDSA too. That takes in P-256 and Ed25519 and hints that 256-bit [elliptic curves](node:ecc) have been weakened, while RSA is not named. He also asks why the cure should be [post-quantum](node:post-quantum) schemes, which are younger and far less studied. The long comment thread is worth a look too. [Read it on schneier.com](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html)
