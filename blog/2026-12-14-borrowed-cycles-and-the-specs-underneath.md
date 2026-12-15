---
title: Borrowed cycles and the specs underneath
date: 2026-12-14
summary: Since 13 December the tree grew from 1,494 to 1,516 nodes, with older ways of spreading work across many computers, the graphics line from Mantle to SPIR-V, and the standards and system software that sit under everyday machines.
---

Since the last tree update, on 13 December, 22 nodes have reached the tree, and it now has 1,516 across 20 lineages. All of them are new entries; none of the existing ones were corrected.

## Borrowed cycles

Yesterday's post covered the software that runs today's supercomputers. Today's entries go further back, to the people who made ordinary computers act like one. [HTCondor](node:htcondor) began at the University of Wisconsin-Madison in 1988, under the name Condor, and ran batch jobs on desktops that were sitting idle. A year later Oak Ridge wrote [Parallel Virtual Machine](node:pvm), which let a network of different computers work as one parallel machine until [MPI](node:mpi) largely replaced it in the mid-1990s.

The volunteer side grew next to [BOINC](node:boinc). [Folding@home](node:folding-at-home), launched at Stanford in October 2000, simulates how proteins fold. During the COVID-19 pandemic so many people joined that it passed one exaflop in March 2020, the first system to do so. At the other end of the period, [Ultra Ethernet](node:ultra-ethernet) reached version 1.0 in June 2025 as an open specification for the networks inside AI clusters.

## From Mantle to SPIR-V

The graphics lineage gained the API that led to [Vulkan](node:vulkan) and the shader language that goes with it. [Mantle](node:mantle), which AMD began with DICE in 2013, was a low overhead alternative to Direct3D and OpenGL; Vulkan was derived from it. [SPIR-V](node:spir-v), released in November 2015, gives drivers an intermediate language for shaders so they no longer need a full compiler, and in September 2024 Microsoft said Direct3D would adopt it too.

## Specs you rarely see

Several entries are standards that most people use without naming. [DDR5](node:ddr5) memory was released by JEDEC in July 2020. [RVA23](node:rva23), ratified in October 2024, fixes what a general purpose [RISC-V](node:risc-v) processor must support, and Google made it the baseline for Android on RISC-V. [Intel 18A](node:intel-18a) entered volume production in late 2025 and shipped in Panther Lake laptops this January. Older and closer to the desk are [DVI](node:dvi), whose signalling carried on into [HDMI](node:hdmi), [Wi-Fi Protected Access](node:wpa), written after WEP was broken, and [LE Audio](node:le-audio), which lets one Bluetooth source broadcast to any number of listeners. [C++20](node:cpp20) added concepts, modules and coroutines.

## System software

The rest runs underneath. [CUPS](node:cups) is the default printing system on most Linux distributions, and Apple adopted it for Mac OS X 10.2 in 2002. [OpenWrt](node:openwrt) started in 2004 from the code Linksys had to publish for its WRT54G routers. [sched_ext](node:sched-ext), merged for Linux 6.12, lets a CPU scheduler be written as BPF programs and loaded at run time. [Interface Builder](node:interface-builder), shown in 1987 and part of [NeXTSTEP](node:nextstep) by 1988, later became part of Xcode 4.

For people who manage code there are [Jujutsu](node:jujutsu), a version control system that stores its commits in [Git](node:git) repositories, [OpenTofu](node:opentofu), the open fork of [Terraform](node:terraform), and [SPDX](node:spdx), the format behind many software bills of materials. In machine learning, [GloVe](node:glove) joins [word2vec](node:word2vec), and [Milvus](node:milvus) joins [Faiss](node:faiss) for vector search.
