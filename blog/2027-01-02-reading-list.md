---
title: Reading list for 2 January
date: 2027-01-02
summary: Five pieces from 31 December and 2 January on reverse-engineering a toy phone, Verilog simulator mismatches, CPU cache behavior, browser-native CAD map layers, and how printf reaches the screen.
---

Five pieces from 31 December and 2 January. They range from hardware and compiler internals to browser mapping and systems fundamentals, including a firmware audit of a children's toy phone, five silent bugs in a hardware description language compiler, C benchmarks for CPU cache locality, rendering DWG drawings directly in OpenLayers, and tracing a single C print call down to the terminal.

## A Toy Phone That Knows How to Phone Home

*Aaddrick Williams, on Aaddrick Williams, 31 December*

Inspecting the firmware of a children's toy phone sold on Amazon, Aaddrick Williams found a hidden program built to report SIM card identifiers and send text messages on command, even though the hardware lacks a SIM slot. He traced the same code across five other phone firmwares and measured thousands of ongoing [DNS](node:dns) lookups to one of its server names. [Read it on Aaddrick Williams](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home)

## When My Simulator and My Verilog Disagreed

*Naveen, on Medium, 2 January*

The creator of the Min-Mozhi hardware description language documents five bugs where his built-in simulator passed tests while the compiled [Verilog](node:verilog) produced the wrong hardware behavior without warning. Each mismatch traced back to Verilog's context-dependent bit-width rules widening expressions differently from the language's own semantics. [Read it on Medium](https://medium.com/@naveenrameshcud/when-my-simulator-and-my-verilog-disagreed-c3bdf51cb2a2)

## Why Netflix Got Only 25% More From 3x the Cores: CPU Caches Explained

*Jash Ambaliya, on Medium, 2 January*

Starting from a Netflix service that gained little throughput when scaled from 16 to 48 cores, Jash Ambaliya walks through how a [CPU cache](node:cpu-cache) moves 64-byte lines, why false sharing stalls multiple cores, and how data layout changes speed. Small [C](node:c-language) benchmarks measure each effect directly, from loop traversal order to array-of-structs versus struct-of-arrays. [Read it on Medium](https://medium.com/@jashambaliya1/why-netflix-got-only-25-more-from-3x-the-cores-cpu-caches-explained-ddbc1ebdb96f)

## Your DWG Has No Idea Where It Is. So I Built an OpenLayers Layer for It.

*mlightcad, on Medium, 2 January*

CAD drawings from tools like [AutoCAD](node:autocad) use local coordinates rather than geographic projections, making them awkward to overlay on web maps. The author compares five common conversion workarounds and explains how they built a [JavaScript](node:javascript) layer for OpenLayers that renders DWG and DXF files directly in the browser. [Read it on Medium](https://medium.com/@mlightcad/your-dwg-has-no-idea-where-it-is-so-i-built-an-openlayers-layer-for-it-cd1941d51013)

## What Really Happens When printf Prints Hello World?

*Abhikrish S M, on Medium, 2 January*

![A DEC VT100 video terminal displaying a directory listing on its CRT screen](https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/DEC_VT100_terminal.jpg/960px-DEC_VT100_terminal.jpg "Photo: Jason Scott, CC BY 2.0, via Wikimedia Commons")

Following a six-line [C](node:c-language) program step by step on Ubuntu, Abhikrish S M inspects preprocessed headers with [GCC](node:gcc), dynamic linking to glibc, the write system call into [Linux](node:linux), and how the terminal draws glyphs. Each layer is verified with small command-line experiments rather than taken on trust. [Read it on Medium](https://medium.com/@abhikrish85/what-really-happens-when-printf-prints-hello-world-2e1da0fd30e8)
