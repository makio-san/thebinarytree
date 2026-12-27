---
title: Old roots of machine learning and the cluster room
date: 2026-12-13
summary: Since 12 December the tree grew from 1,451 to 1,494 nodes, with the older ideas behind modern machine learning, the software that runs supercomputers, and the buses and tools that sit under everyday systems.
---

Since the last tree update, on 12 December, 43 nodes have reached the tree, and it now has 1,494 across 20 lineages. No existing entries were corrected in this period; everything below is new.

## Machine learning before it was big

Several of the new entries are older than most readers would guess. The [Neocognitron](node:neocognitron), proposed by Kunihiko Fukushima in 1979, stacked layers of simple and complex cells modelled on the visual cortex, a layout that convolutional networks later followed. Chris Watkins introduced [Q-learning](node:q-learning) in 1989, a way for an agent to learn the value of actions from reward alone. [TD-Gammon](node:td-gammon), Gerald Tesauro's backgammon program at IBM, taught itself by playing against itself and by 1993 played just below the best humans.

Not every idea of that era was statistical. [Cyc](node:cyc), begun by Douglas Lenat in 1984, tried to write common sense down as logic, and its ontology reached about 1.5 million terms by 2017.

The newer half of the set shows how those ideas returned. [Monte Carlo Tree Search](node:monte-carlo-tree-search), named in 2006, became the search inside AlphaGo once it was paired with neural networks. [Seq2seq](node:seq2seq), from 2014, turned one sequence into another and let Google rebuild Translate in 2016. The [Vision Transformer](node:vision-transformer) of 2020 read images as patches of 16 by 16 pixels and ended the lead of convolutional networks in image classification.

## The cluster room

A second group covers the machines that do the work. [Slurm](node:slurm) hands out nodes and queues jobs, and by November 2021 it ran about 60 percent of the TOP500 supercomputers. Since 2005 at least half of the ten fastest machines have run the [Lustre](node:lustre) file system. [BOINC](node:boinc) took the opposite route in 2002, spreading work across volunteers' own computers. On the chip side, [AWS Trainium](node:aws-trainium) and the [Groq LPU](node:groq-lpu) join the accelerators, and two 2026 entries show where hardware is heading: [backside power delivery](node:backside-power-delivery), which Intel shipped first in January, and [co-packaged optics](node:co-packaged-optics), which puts the light beside the switch chip.

## Under everyday systems

The rest is plumbing. [Modbus](node:modbus), from 1979, and [CAN bus](node:can-bus), from 1986, still let factory equipment and car electronics talk. [VGA](node:vga) and [DisplayPort](node:displayport) bracket two decades of display cables, and [LPDDR](node:lpddr) and [GDDR](node:gddr-sdram) memory fill in what sits beside phone and graphics chips.

For people who debug systems there are [tcpdump](node:tcpdump), [strace](node:strace), [Nagios](node:nagios) and [Snort](node:snort). For builders there are [Ninja](node:ninja), [Fossil](node:fossil-scm) and [reproducible builds](node:reproducible-builds), which Debian took up across its archive in 2013. Privacy gets two entries: [differential privacy](node:differential-privacy), used for the US 2020 census data, and [confidential computing](node:confidential-computing).

A few familiar names close the list. [PowerPoint](node:powerpoint) was written at Forethought and bought by Microsoft in 1987 for about $14 million, three months after its release. [SPDY](node:spdy) became the starting point for HTTP/2, and the [JSON Web Token](node:jwt) became RFC 7519 in 2015.
