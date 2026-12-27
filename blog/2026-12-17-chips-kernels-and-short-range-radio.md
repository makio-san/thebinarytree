---
title: Chips, kernels and short-range radio
date: 2026-12-17
summary: Since 16 December the tree grew from 1,546 to 1,569 nodes, with High-NA EUV, new data center and laptop chips, a disputed quantum chip, Linux projects from Fedora to Asahi, and three short-range radios.
---

Since the last tree update, on 16 December, 23 nodes have reached the tree, and it now has 1,569 across 20 lineages. Most of them sit low in the stack: how chips are printed, what runs on them, and how small devices talk to each other.

## Printing and packaging chips

[High-NA EUV](node:high-na-euv) joins [EUV lithography](node:euv-lithography). It raises the numerical aperture from 0.33 to 0.55 with bigger mirrors, so finer features print in one exposure. ASML shipped the first modules of the first machine to Intel in December 2023.

Two chips show where the parts go. The [AMD Instinct MI300A](node:amd-instinct-mi300a), announced on 6 December 2023, puts 24 [Zen](node:amd-zen) 4 cores, CDNA 3 graphics cores and 128 GB of HBM3 in one stacked package, and it is what El Capitan is built on. [Qualcomm Oryon](node:qualcomm-oryon) came from the start-up NuVia, which Qualcomm bought in 2021, and first shipped in the Snapdragon X laptop chips in June 2024.

[Aurora](node:aurora-supercomputer), the Intel and Cray machine at Argonne, joins [Frontier](node:frontier-machine). It was fully installed in June 2023 after years of delays, and in May 2024 it became the second system on the Top500 past an exaflop.

[Majorana 1](node:majorana-1) is the most cautious entry. Microsoft announced it in February 2025 as a step toward topological qubits, but whether it really shows Majorana zero modes is disputed, and the entry says so.

## What runs on them

The Linux family grew by four. [Fedora Linux](node:fedora-linux) continued [Red Hat Linux](node:red-hat) from November 2003 and is now upstream of CentOS Stream and RHEL. [Asahi Linux](node:asahi-linux) ports Linux to Apple silicon Macs by reverse engineering undocumented chips. [Wine](node:wine), started in 1993, runs Windows programs by reimplementing the Windows interfaces rather than emulating a machine. [Bcachefs](node:bcachefs), under [Btrfs](node:btrfs), entered the kernel in Linux 6.7 and was taken out again from 6.18.

Under [Xen](node:xen) sits the [unikernel](node:unikernel), a program linked with only the operating system code it needs. MirageOS reached 1.0 in December 2013. [Intel TDX](node:intel-tdx) joins [confidential computing](node:confidential-computing) and runs whole virtual machines that the host cannot read.

## Short-range radio

The telecom lineage gained three radios. [Z-Wave](node:z-wave), from the Copenhagen company Zensys in 1999, is a low energy mesh for home automation. [Ultra-wideband](node:ultra-wideband) was allowed for unlicensed use by the FCC in 2002 and reached phones with the iPhone 11 in 2019, for precise locating and car keys. [Wi-Fi HaLow](node:wifi-halow) runs [Wi-Fi](node:wifi) below 1 GHz for sensors and meters. Under [RFID](node:rfid) sits the [Flipper Zero](node:flipper-zero), a pocket tool whose misuse led Amazon to stop selling it.

## Elsewhere

- The [Boltzmann machine](node:boltzmann-machine), published by Ackley, Hinton and Sejnowski in 1985, joins the [Hopfield network](node:hopfield-network).
- [Dafny](node:dafny), from Microsoft Research, proves its own preconditions and invariants before it emits code.
- [AV2](node:av2) followed [AV1](node:av1) on 28 May 2026, and [libp2p](node:libp2p) was spun out of [IPFS](node:ipfs) in 2016.
- [PlayStation 5](node:playstation-5), [Bevy](node:bevy), [Neuralink](node:neuralink) and [openpilot](node:openpilot) round out the update.
