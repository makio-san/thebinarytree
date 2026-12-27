---
title: Reading list for 14 December
date: 2026-12-14
summary: Four pieces from 13 and 14 December on how familiar parts of computing came to work the way they do, from the memory cell and the JavaScript array to Linux on Apple's chips and the documentation behind Ubuntu.
---

Four pieces from the last two days. One traces memory from a single transistor and capacitor to the stacked chips beside AI processors, one reports Linux running on the newest Apple Macs, one is a farewell from the person who rebuilt documentation at Canonical, and one explains a small surprise hidden in JavaScript arrays.

## Why Your RAM Costs 6x More Than It Did: DDR3 vs DDR4 vs DDR5, and How AI Broke the Memory Market

*James, on Medium, 13 December*

![The die of a 1989 Micron 1 megabit DRAM chip, its memory cells laid out in rows of blocks](https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/MT4C1024-HD.jpg/960px-MT4C1024-HD.jpg "Photo: ZeptoBars, CC BY 3.0, via Wikimedia Commons")

A plain guide to [DRAM](node:dram), from Robert Dennard's one transistor cell at IBM to [DDR5](node:ddr5), [GDDR](node:gddr-sdram) and [High Bandwidth Memory](node:high-bandwidth-memory). It shows why memory has answered in about the same number of nanoseconds for twenty years while its bandwidth kept doubling, and why factories moving wafers to AI memory made the RAM in an ordinary PC so expensive this year. [Read it on Medium](https://medium.com/@riddlegame2021/why-your-ram-costs-6x-more-than-it-did-ddr3-vs-ddr4-vs-ddr5-and-how-ai-broke-the-memory-market-a242801b6108)

## Support for M4 Class Macs with Vulkan 1.4; Significant M5 Progress; Release/Progress Update

*Cody, on the Gravity Linux blog, 13 December*

Gravity Linux, a Fedora based [Linux](node:linux) for [Apple silicon Macs](node:apple-silicon-mac), now installs on M4 machines with [KDE](node:kde) or [GNOME](node:gnome). The update explains how Windows games reach the Mac's GPU through a chain of translators: Wine for Windows itself, DXVK and vkd3d-proton from [DirectX](node:directx) to [Vulkan](node:vulkan), and FEX from x86 to ARM. It credits Asahi Linux for first getting games running on the M1 and M2. [Read it on gravitylinux.org](https://gravitylinux.org/blog/m4-release/)

## Why I am leaving Canonical

*Daniele Procida, on his own site, 13 December*

The head of documentation at Canonical, the company behind [Ubuntu](node:ubuntu), looks back on five and a half years in which the documentation team grew from four people to forty. The post describes documentation becoming part of the engineering culture and the company's open source commitment, and sets out a plan to spend 2027 helping people in Namibia build on open source software. [Read it on vurt.org](https://vurt.org/articles/leaving-canonical/)

## The curious case of missing array elements in JavaScript

*Hyyan Abo Fakher, on DEV, 14 December*

While writing a version of filter from scratch, the author found that a [JavaScript](node:javascript) array with an empty slot and one holding undefined look the same when read but are not the same thing. Arrays are objects, a hole is a missing property, and the ECMAScript specification tells filter to skip it, which a single check with the in operator reproduces. [Read it on DEV](https://dev.to/hyyan/the-curious-case-of-missing-array-elements-in-javascript-2k38)
