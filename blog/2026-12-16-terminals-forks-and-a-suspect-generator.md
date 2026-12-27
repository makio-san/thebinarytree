---
title: Terminals, forks and a suspect generator
date: 2026-12-16
summary: Since 15 December the tree grew from 1,536 to 1,546 nodes, with terminal multiplexers, two operating system forks, SELinux, a backdoored random number generator and two corrected robot dates.
---

Since the last tree update, on 15 December, ten nodes have reached the tree, and it now has 1,546 across 20 lineages. Two older entries were corrected, and Kiva now credits all three of its co-founders.

## Sessions that outlive the connection

The Unix lineage gained a small tool that many people use every day. [GNU Screen](node:gnu-screen), by Oliver Laumann and Carsten Bormann, came out in 1987. It runs several sessions inside one terminal and lets a user detach and come back later, so a remote job keeps running after the connection drops. [tmux](node:tmux), by Nicholas Marriott, followed on 20 November 2007. It does most of what Screen does with its own keybindings and ships in the OpenBSD base system.

## Two forks

[DragonFly BSD](node:dragonfly-bsd) is Matthew Dillon's fork of [FreeBSD](node:freebsd) 4.8, announced on 16 July 2003. He expected FreeBSD 5's approach to threading and multiprocessing to perform poorly and went his own way. The two projects still share bug fixes and drivers. [illumos](node:illumos) continued OpenSolaris after Oracle discontinued it in 2010, and now sits under [Solaris](node:solaris) as the base for several distributions.

Under [Linux](node:linux), the tree now has [SELinux](node:selinux), released on 22 December 2000 and credited to the NSA and Red Hat. It enforces mandatory access control and keeps the enforcement separate from the policy.

## A generator to distrust

The security lineage gained a cautionary entry. [Dual_EC_DRBG](node:dual-ec-drbg), a random number generator built on [elliptic curves](node:ecc), was standardized by NIST around June 2006 despite public warnings that its design allowed a backdoor. In 2013 The New York Times reported documents that appeared to confirm the NSA held one, and NIST withdrew it in 2014.

Next to [ML-KEM](node:ml-kem) sits [FrodoKEM](node:frodokem), a post-quantum key encapsulation scheme that relies on plain learning with errors over unstructured lattices. It trades size for caution. It was submitted to NIST on 30 November 2017 and ended as a round 3 alternate, but ISO has since standardized it and Germany's BSI recommends it for long-term secrets.

## Elsewhere

- The [Transputer](node:transputer), from Inmos in Bristol, joins [CSP](node:csp). Released in 1984, it gave each chip its own memory and serial links to its neighbours, and it was meant to be programmed in occam.
- [GraalVM](node:graalvm), first released for production in May 2019, sits under [Java](node:java). Its compiler is written in Java, and it can build native executables that start quickly.
- [HAProxy](node:haproxy), Willy Tarreau's load balancer, joins the web servers next to [nginx](node:nginx). Its first release was on 16 December 2001, twenty five years ago today.

## Corrections

The fact checker fixed two robot dates. [ASIMO](node:asimo) did not simply retire in 2018: Honda stopped developing it that year and retired it in 2022. The [Mars rovers](node:spirit-opportunity) were designed for ninety Martian days, not ninety days, and the entry now says that Spirit worked until 2010 and Opportunity until 2018. [Kiva](node:kiva) now credits Raffaello D'Andrea and Peter Wurman next to Mick Mountz.
