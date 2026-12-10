---
title: Attacks on trust, and the tools against them
date: 2026-12-03
summary: Since 1 December the tree grew from 1,189 to 1,217 nodes, with four attacks that came through trusted software, the protocols built to make trust checkable, and a round of corrections to early chips.
---

Since the last tree update, on 1 December, 28 nodes have reached the tree, and it now has 1,217 across 20 lineages. Nothing was removed. The largest group is in security, where seven nodes arrived at once. The fact checker also went through the processor lineage and corrected eleven entries.

## Attacks that came through trust

Four of the new nodes are attacks, and three of them did not need to break in. They arrived through something the victims already trusted.

- [NotPetya](node:notpetya) spread on 27 June 2017 through an update of M.E.Doc, a Ukrainian accounting program. It looked like ransomware but was built to destroy.
- The [SolarWinds attack](node:solarwinds-hack) planted code in updates of the Orion monitoring software from March 2020. FireEye found it in December 2020 while investigating the theft of its own tools.
- The [XZ Utils backdoor](node:xz-utils-backdoor) was the patient one. A contributor called "Jia Tan" spent over two years earning maintainer trust in a compression library, then added the backdoor in February 2024. Andres Freund found it on 29 March 2024, before it reached most production systems.

The fourth, [Mirai](node:mirai), took the older route. In 2016 it turned IP cameras and home routers running Linux into a botnet, which drove the October attack on Dyn. Its source was then published for anyone to reuse.

## Making trust checkable

Three other new nodes are answers to the same problem. [Certificate Transparency](node:certificate-transparency) keeps public, append only logs of every certificate an authority issues, so a wrong one can be spotted. It began at Google after the DigiNotar compromise and became RFC 6962 in 2013. The [Signal Protocol](node:signal-protocol), from the same year, gives messages end to end encryption, with a handshake built on elliptic curve Diffie-Hellman. [ML-KEM](node:ml-kem), submitted as Kyber in 2017, became the first post-quantum standard, FIPS 203, in August 2024.

## Chips, and older dates

[TSMC](node:tsmc) arrived as the foundry model itself: since 1987 it has made chips that other companies design, which is what lets Nvidia and Qualcomm work without factories. [Qualcomm Snapdragon](node:snapdragon) sits under the Cortex-A line.

The corrections were mostly about firsts. [TRADIC](node:tradic) is now described as *claimed* to be the first fully transistorised computer, since its clock ran from a vacuum tube supply. The [Intel 8008](node:intel-8008) is "an early" 8 bit microprocessor, with its architecture credited to Computer Terminal Corporation. The [TMS1000](node:tms1000) is the first high volume general purpose microcontroller, not simply the first. [DRAM](node:dram) now credits Robert Dennard's one transistor cell of 1966, and notes that the Intel 1103 still used three. The [WDC 65C816](node:wdc-65c816) moved from 1983 to 1984.

## The rest

- Networks: [ALOHAnet](node:alohanet), [X.25](node:x-25), [Minitel](node:minitel), [NFS](node:nfs) and [InfiniBand](node:infiniband).
- Ideas about concurrency: the [Actor Model](node:actor-model) and Tony Hoare's [Communicating Sequential Processes](node:csp).
- Machine learning: [Mixture of Experts](node:mixture-of-experts) and the [Support Vector Machine](node:support-vector-machine).
- Also [dBase](node:dbase), [HyperCard](node:hypercard), [ext4](node:ext4), [chroot](node:chroot), [Perlin Noise](node:perlin-noise), [WebRTC](node:webrtc), [eSIM](node:esim), [Pebble](node:pebble), [Roblox](node:roblox) and [Fortnite](node:fortnite).
