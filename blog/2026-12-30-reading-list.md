---
title: Reading list for 30 December
date: 2026-12-30
summary: Six pieces from 24 to 29 December on early computing history, a 26-year-old glibc bug, post-quantum SSH, and analog and neuromorphic hardware.
---

Six pieces from the last week. Two look back at foundational machines and patents, two examine security and maintenance in core Unix software, and two cover chips that move AI inference out of standard digital processors.

## Celebrating 20 years of PDP-1 Holiday Singalongs

*Wes Fenlon, on Computer History Museum, 25 December*

![The restored DEC PDP-1 minicomputer at the Computer History Museum Demo Lab](https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/DEC_PDP-1_Demo_Lab_at_Mountain_View%27s_Computer_History_Museum.jpg/960px-DEC_PDP-1_Demo_Lab_at_Mountain_View%27s_Computer_History_Museum.jpg "Photo: Alexey Komarov, CC BY-SA 4.0, via Wikimedia Commons")

In 1961, MIT student Peter Samson wrote the Harmony Compiler so a [DEC PDP-1](node:pdp-1) could convert musical notation into real-time polyphonic music. Decades later, surviving paper tapes and a basement printout let him restore the program for the Computer History Museum's working machine, now marking 20 years of annual holiday concerts. [Read it on Computer History Museum](https://computerhistory.org/blog/celebrating-20-years-of-pdp-1-holiday-singalongs/)

## A 26-year-old glibc bug gives you root without a password

*Yigit Colakoglu, Toon Kling, Ozgun Kultekin, and Taha Biyikli, on Wakefield, 29 December*

Researchers at Wakefield trace a local root vulnerability in [Linux](node:linux) back to two old omissions in the GNU C Library: `OUTPUT_CHARSET` was not stripped for setuid programs in 1999, and the UTF-7 converter added in 2000 encodes null terminators as `+AA`. Combined with 2020 heap-allocation changes, an error message in `su` runs past its buffer into attacker-controlled bytes passed to `fprintf`. [Read it on Wakefield](https://wakefield.co/research/glibc-local-privilege-escalation)

## OpenSSH 10.7 / 10.7p1

*The OpenSSH team, on OpenSSH, 28 December*

The release notes for OpenSSH 10.7 record more commits in two and a half months than in all of 2025, driven by community reports and AI-assisted security scanners that pushed the maintainers toward more frequent releases. The update also accelerates the shift from classical key agreement toward [post-quantum cryptography](node:post-quantum) in [SSH](node:ssh) and retires legacy compatibility workarounds. [Read it on OpenSSH](https://www.openssh.org/releasenotes.html)

## IEEE Commemorates 150 Years of the Telephone

*Joanna Goodrich, on IEEE Spectrum, 24 December*

![Drawing of Alexander Graham Bell's 1876 liquid telephone transmitter](https://upload.wikimedia.org/wikipedia/commons/0/02/Bell_liquid_telephone_transmitter_1876.png "Photo: Floyd L. Darrow, public domain, via Wikimedia Commons")

To mark 150 years since Alexander Graham Bell's 1876 [telephone](node:telephone) patent, IEEE launched two virtual exhibits tracing his work from visible speech and his harmonic telegraph to the first voice call to Thomas Watson. The piece explains how Bell moved from discrete telegraph pulses to an undulating analog current and why the patent remains a landmark in communications. [Read it on IEEE Spectrum](https://spectrum.ieee.org/ieee-150-years-telephone)

## Power-Hungry Data Centers Welcome Analog Chips in 2027

*Rahul Rao, on IEEE Spectrum, 26 December*

Faced with the [von Neumann bottleneck](node:von-neumann-architecture) of shuttling model weights between memory and GPUs, chipmakers such as Mythic and EnCharge are pairing [analog computing](node:analog-computing) with digital control logic for large language model inference. By multiplying weights directly in flash memory or switched capacitors, these hybrid chips aim to cut data-center power use if noise and reloading overhead can be kept in check. [Read it on IEEE Spectrum](https://spectrum.ieee.org/analog-ai-chips)

## Brain-Like Computing Is Coming to Consumers in 2027

*Dina Genkina, on IEEE Spectrum, 28 December*

Neuromorphic processors built around spiking neural networks are moving out of research labs into always-on consumer hardware, including smart baby monitors, radar smoke detectors, and seizure-predicting glasses. Because event-driven chips such as Innatera's Pulsar and BrainChip's Akida compute only when a sensor triggers, they promise long battery life and local inference without cloud access. [Read it on IEEE Spectrum](https://spectrum.ieee.org/neuromorphic-gadgets)
