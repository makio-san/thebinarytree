---
title: Old languages and new plumbing
date: 2026-12-08
summary: Since 7 December the tree grew from 1,226 to 1,249 nodes, with ten languages from the 1980s and later, and the firmware, security and compiler layers that sit under everyday machines.
---

Since the last tree update, on 7 December, 23 nodes have reached the tree, and it now has 1,249 across 20 lineages. Nothing was removed or rewritten. Name search also changed: an exact name now ranks first, so a search for Rust finds [Rust](node:rust) before anything that only contains the letters.

## Ten languages, mostly from the 1980s

The languages lineage filled gaps between its best known names.

- [C](node:c-language) now has its standards. [ANSI C](node:ansi-c) was completed in 1989 as X3.159-1989 and adopted by ISO the next year. [C99](node:c99) added long long, _Bool, variable length arrays and designated initializers.
- Under [ML](node:ml) sit [Standard ML](node:standard-ml), defined formally as typing rules and operational semantics in 1990, and [Miranda](node:miranda), David Turner's lazy, purely functional language of 1985, which strongly influenced Haskell.
- Under [Haskell](node:haskell) sits [Agda](node:agda), Ulf Norell's 2007 rewrite of a proof assistant from Chalmers, where proofs are written as ordinary programs.
- Object oriented branches gained [Eiffel](node:eiffel), Bertrand Meyer's language of 1986 built around design by contract, and [Self](node:self-language), a prototype based dialect of [Smalltalk](node:smalltalk) from Xerox PARC whose compiler work went into the HotSpot virtual machine for Java.
- [Modula-3](node:modula-3), from DEC and Olivetti, was little used in industry but influenced Java, C#, Python and Nim.
- Two later ones: [CoffeeScript](node:coffeescript) of 2009, which compiles to JavaScript, and [Raku](node:raku), begun as Perl 6 in 2000, first released on 25 December 2015 and renamed in 2019.

## The layers underneath

The other thirteen nodes are parts most people never see.

- Firmware and power: [UEFI](node:uefi), which replaced the PC BIOS and was handed by Intel to the Unified EFI Forum in July 2005, and [USB Power Delivery](node:usb-power-delivery), finished in July 2012 with up to 100 watts, later 240.
- Trust on the web: [ACME](node:acme), the protocol behind [Let's Encrypt](node:lets-encrypt) that proves control of a domain with no human involved, published as RFC 8555 in March 2019. [Encrypted Client Hello](node:encrypted-client-hello), published as RFC 9849 in March 2026, hides from the network which site a browser is opening.
- Processors: [ARM TrustZone](node:arm-trustzone) runs secure code beside the normal system on the same core, first in the ARM1176 cores of 2004. [Arm Neoverse](node:arm-neoverse) is Arm's server line, whose N1 core went into AWS Graviton2. [AMD 3D V-Cache](node:amd-3d-v-cache) stacked 64 MB of cache on a Zen 3 die in the Ryzen 7 5800X3D of April 2022. The [RISC-V Vector Extension](node:risc-v-vector) reached version 1.0 in 2021.
- Compilers and accelerators: [MLIR](node:mlir), begun at Google for TensorFlow and released as part of [LLVM](node:llvm) in 2019, and [SYCL](node:sycl), a Khronos standard for writing accelerator code in single source C++.

## The rest

- [Proton](node:proton), Valve's layer on Wine that has run Windows games on Linux through Steam Play since August 2018.
- [OpenXR](node:openxr), the Khronos standard for headsets, at version 1.0 since July 2019.
- [Delta Lake](node:delta-lake), a table format that adds ACID transactions to the files of a data lake, open source since 2019.
