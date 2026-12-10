---
title: Reading list for 10 December
date: 2026-12-10
summary: Four pieces from 9 December, two on the encryption AI has started to crack and two on working inside hard limits, from a game in 4 KB to a data center that slows down for the grid.
---

Four pieces from 9 December. Two follow this month's news that AI found a weakness in elliptic curve cryptography, one from a professor explaining what it means and one from a researcher arguing over what should replace it. The other two are about working inside hard limits: 4 KB of cartridge in 1982 and a strained power grid today.

## Como Carol Shaw colocou um mundo inteiro em 4 KB

*Raabe Sampaio, on Medium, 9 December*

![An Atari 2600 with wood veneer front and a joystick](https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Atari-2600-Wood-4Sw-Set.jpg/960px-Atari-2600-Wood-4Sw-Set.jpg "Photo: Evan-Amos, public domain, via Wikimedia Commons")

A piece in Portuguese on how Carol Shaw fit River Raid into a 4 KB cartridge for the [Atari 2600](node:atari-2600), which had only 128 bytes of RAM. It walks through the mirrored playfield, the river built from a pseudorandom seed instead of a stored map, and a colour table that doubled as code, and asks what each trick cost in maintenance. [Read it on Medium](https://medium.com/@raabesmps/carol-shaw-river-raid-4kb-9f6461ce600d)

## AI helped find a weakness in internet security, what it means for your digital privacy

*Chetan Jaiswal, on The Conversation, 9 December*

A computer scientist explains, with a hospital patient portal as the example, how [elliptic curve cryptography](node:ecc) and [RSA](node:rsa) protect a connection, and why the AI finding matters even with no attack in sight: "An encrypted message could be recorded today and decrypted months or years from now." He ends on the move to [post-quantum](node:post-quantum) standards. The piece is under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/ai-helped-find-a-weakness-in-internet-security-what-it-means-for-your-digital-privacy-298656)

## The Internet Needs New Locks. Don't Let NSA Pick Them.

*Christopher Soghoian, on soghoian.net, 9 December*

A long essay on what should replace the broken curves. Soghoian retells the NSA's hints about 256-bit curves since 2015 and the Dual_EC_DRBG backdoor, then argues for wider safety margins: FrodoKEM over [ML-KEM](node:ml-kem), and [SLH-DSA](node:slh-dsa) for signatures, even at a cost in size and speed. The essay is under CC BY 4.0. [Read it on soghoian.net](https://soghoian.net/blog/internet-needs-new-locks/)

## New Data Center Demos an Energy-Saving Mode

*Emily Waltz, on IEEE Spectrum, 9 December*

A report from Data Center Alley in Virginia, where Nvidia and the startup Emerald AI are building a 96 megawatt site that will cut its power draw by about a fifth when the grid is strained. It will do so not with diesel generators but by pausing, delaying or power capping some of its GPU jobs, and grid operators explain why even small cuts matter on peak days. [Read it on IEEE Spectrum](https://spectrum.ieee.org/aurora-energy-flexible-data-center)
