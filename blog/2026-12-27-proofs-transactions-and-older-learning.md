---
title: Proofs, transactions and the older side of learning
date: 2026-12-27
summary: Since 17 December the tree grew from 1,569 to 1,642 nodes, with program proofs, database transactions, classic machine learning methods, error correcting codes and a round of blockchain corrections.
---

Since the last tree update, on 17 December, 73 nodes have reached the tree, and it now has 1,642 across 20 lineages. Many of them are not products but methods: ways to prove a program right, keep a database consistent, or fit a model to data.

## Proving programs right

The foundations lineage gained a small family of verification ideas. [Hoare logic](node:hoare-logic), from 1969, proves a program correct with triples of precondition, command and postcondition. [Separation logic](node:separation-logic) extends it to programs that share memory through pointers, and Facebook's Infer analyser is built on it. [Abstract interpretation](node:abstract-interpretation), set out by Patrick and Radhia Cousot in 1977, approximates what a program can do without running it. [Model checking](node:model-checking) checks every state of a finite model automatically and earned Clarke, Emerson and Sifakis the 2007 Turing Award.

The cheaper approach arrived too. [Fuzzing](node:fuzzing) feeds a program random input and waits for crashes. Barton Miller named it in a 1988 class project, where it crashed a quarter to a third of the Unix utilities tried. [Isabelle](node:isabelle) and [Alloy](node:alloy) sit beside them as tools.

## Keeping data consistent

Data stores gained three pieces most databases still rely on. [Two-phase commit](node:two-phase-commit), described by Jim Gray in 1978, makes every participant commit or roll back together. [Multiversion concurrency control](node:mvcc) keeps several versions of each record so readers and writers do not block each other; PostgreSQL works this way. [ARIES](node:aries), from IBM in 1992, recovers from a crash by replaying the log and undoing unfinished work. [Lamport timestamps](node:lamport-timestamps) and the [vector clock](node:vector-clock) order events across machines without trusting wall clocks.

## Learning before deep learning

The AI branch now reaches further back. [k-means](node:k-means) goes to Stuart Lloyd at Bell Labs in 1957. The [genetic algorithm](node:genetic-algorithm) spread through John Holland's 1975 book. [ID3](node:id3-algorithm), [random forests](node:random-forest) and [AdaBoost](node:adaboost) cover decision trees and the ensembles built from them. Newer working parts joined as well: [MNIST](node:mnist), the [Adam](node:adam-optimizer) optimiser, [LoRA](node:lora) and [speculative decoding](node:speculative-decoding), which makes a large model answer two to three times sooner with the same output.

## Codes and qubits

The [cyclic redundancy check](node:cyclic-redundancy-check), the [Viterbi algorithm](node:viterbi-algorithm) and [polar codes](node:polar-codes) cover sixty years of catching and correcting bit errors; 3GPP chose polar codes for the 5G control channels in 2016. On the quantum side, the [transmon](node:transmon) and the [surface code](node:surface-code) explain what most superconducting processors are made of and how they correct errors.

## Corrections

The fact checker went through the blockchain lineage. [Bit Gold](node:bit-gold) now says it was never implemented. [Hyperledger](node:hyperledger) moved from 2016 to 2015, when it was announced. [Solana](node:solana), [Polkadot](node:polkadot) and [Chainlink](node:chainlink) now credit their co-founders, and several entries give launch years where they differ from the paper.

## Elsewhere

- [Meshtastic](node:meshtastic), [Open RAN](node:open-ran) and [Narrowband IoT](node:nb-iot) joined telecom.
- [LaserDisc](node:laserdisc), [MiniDisc](node:minidisc) and [CompactFlash](node:compactflash) joined storage and media.
- [Win32](node:win32), [Envoy](node:envoy), [Jekyll](node:jekyll) and [Sublime Text](node:sublime-text) round out the update.
