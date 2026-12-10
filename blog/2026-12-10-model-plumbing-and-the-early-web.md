---
title: Model plumbing, early web commons and new keys
date: 2026-12-10
summary: Since 9 December the tree grew from 1,322 to 1,394 nodes, with the techniques and libraries under large models, the shared corners of the early web, and a run of signatures and second factors.
---

Since the last tree update, on 9 December, 72 nodes have reached the tree, and it now has 1,394 across 20 lineages. Nothing was removed and no dates were corrected this time.

## What sits under a large model

The AI lineage gained the parts people rarely name. [Dropout](node:dropout) from 2012 and [batch normalization](node:batch-normalization) from 2015 made deep networks easier to train. [U-Net](node:u-net), built in 2015 for segmenting images from few examples, later became the denoising network inside diffusion models. [FlashAttention](node:flashattention) computes attention in small tiles held in fast GPU memory, which made long contexts much cheaper, and [vLLM](node:vllm) stores the attention cache in fixed size pages, an idea taken from virtual memory.

On the usage side, [chain-of-thought prompting](node:chain-of-thought) from January 2022 asks a model to write out its steps first, and [retrieval-augmented generation](node:retrieval-augmented-generation) from May 2020 has it look documents up before answering. [FAISS](node:faiss) finds the nearest vectors in sets too large for memory. [GPT-4](node:gpt-4) and [GPT-5](node:gpt-5) are now in the tree, as are [AlphaFold 3](node:alphafold-3) and [Agent2Agent](node:agent2agent), a protocol for agents to talk to each other rather than to tools.

Older numerical layers sit underneath: [BLAS](node:blas) from 1979, [LAPACK](node:lapack) built on it in 1992, and the [Message Passing Interface](node:mpi) from 1994, which most supercomputer codes still use.

## The early web as a commons

Before the big platforms, much of the web was shared and hand made. [Project Gutenberg](node:project-gutenberg) began in 1971 with one typed document sent over ARPANET. [Archie](node:archie) indexed public FTP servers in 1990. [GeoCities](node:geocities) gave away pages from November 1994, and [WikiWikiWeb](node:wikiwikiweb) let any reader edit from March 1995. [Slashdot](node:slashdot) argued in moderated comments from 1997, [Flickr](node:flickr) popularised tagging in 2004, and [Reddit](node:reddit) followed in 2005. Alongside them: [Winamp](node:winamp), [Gnutella](node:gnutella), [XMPP](node:xmpp) and the [HTTP cookie](node:http-cookie) of 1994.

## Signatures and second factors

The security lineage added [SHA-1](node:sha-1), broken in practice in 2017, [ECDSA](node:ecdsa) and [ML-DSA](node:ml-dsa), the lattice based signature NIST standardised in August 2024. For logins there are [Argon2](node:argon2), [TOTP](node:totp), the [YubiKey](node:yubikey), [SAML](node:saml) and [DNSSEC](node:dnssec).

## The rest

- Browsers: [Gecko](node:gecko), [Safari](node:safari) and [Servo](node:servo-engine).
- Developer tools: [Lint](node:lint), [GDB](node:gdb), [Autoconf](node:autoconf), [Valgrind](node:valgrind), [Pandoc](node:pandoc) and [Typst](node:typst).
- Compression and formats: [Deflate](node:deflate), [LZ4](node:lz4), [Snappy](node:snappy), [CBOR](node:cbor) and [Apache Avro](node:apache-avro).
- Interfaces: [SwiftUI](node:swiftui), [Jetpack Compose](node:jetpack-compose), [Metal](node:metal) and [Elm](node:elm).
- Systems: [Rust for Linux](node:rust-for-linux), [gVisor](node:gvisor), [Netfilter](node:netfilter), [launchd](node:launchd) and [dpkg](node:dpkg).
- Office and type: [OpenOffice.org](node:openoffice-org), its fork [LibreOffice](node:libreoffice), [Aldus PageMaker](node:pagemaker) and [OpenType](node:opentype).
