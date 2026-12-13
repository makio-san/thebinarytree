---
title: Cables, logins, proofs and a few corrected firsts
date: 2026-12-11
summary: Since 10 December the tree grew from 1,394 to 1,419 nodes, with the buses and cables between machines, the ways we log in to them, software proven correct, and six early personal computers described more carefully.
---

Since the last tree update, on 10 December, 25 nodes have reached the tree, and it now has 1,419 across 20 lineages. Six summaries in the personal computer lineage were also rewritten.

## The cables between machines

The tree gained the connectors most people have plugged in without a second thought. [SCSI](node:scsi) was standardised in 1986 from Shugart's SASI, and its commands still live on in USB storage. [FireWire](node:firewire), begun by Apple in 1986 and finished as IEEE 1394-1995, carried camcorder video in real time but lost the mass market to USB. [Serial ATA](node:serial-ata) replaced the wide ribbon cable inside PCs in 2003, the same year as [HDMI](node:hdmi). [Thunderbolt](node:thunderbolt) put PCI Express and DisplayPort on one cable in 2011 and moved to the USB-C connector from version 3.

## Logging in from elsewhere

The network and security lineages filled in how people reach remote machines. The [File Transfer Protocol](node:ftp) dates from RFC 114 in April 1971. [Kerberos](node:kerberos), built at MIT for Project Athena, issued tickets from 1989, and version 5 is still the default sign in for Windows domains. The same project produced the [X Window System](node:x-window-system), at protocol version 11 since 1987. [SSH](node:ssh), which Tatu Ylönen designed in 1995 to stop passwords crossing the network in the clear, is now the usual way in.

Newer entries deal with trust at scale: [Messaging Layer Security](node:messaging-layer-security), RFC 9420 from July 2023, for encrypted groups of tens of thousands, and [Sigstore](node:sigstore), which signs open source releases with short lived certificates and logs every signature in public.

## Proofs and safer pointers

[Rocq](node:rocq), released as Coq in 1989 and renamed in 2025, is a proof assistant. [CompCert](node:compcert) used it to prove a whole optimizing C compiler correct. [CHERI](node:cheri) attacks the same C problem in hardware, giving every pointer bounds the processor enforces. [C23](node:c23), the current C standard, was published in October 2024.

## Corrected firsts

Six summaries are now more careful. The [Kenbak-1](node:kenbak-1) sold 44, not about 40. [VisiCalc](node:visicalc) is the first spreadsheet program for personal computers, not the first spreadsheet. The [Commodore 64](node:commodore-64) is credited, after Guinness World Records, as the best selling desktop model. The [ZX80](node:zx80) was advertised as the first computer under 100 pounds. The [Acorn Archimedes](node:acorn-archimedes) was described at launch as the first RISC computer cheap enough for home use. And the [Compaq Portable](node:compaq-portable) was one of the first IBM compatibles, after the Columbia Data Products MPC 1600 of 1982.

## The rest

- Theory: [regular expressions](node:regular-expression) from 1951, the [Turing test](node:turing-test) from 1950, and [ELIZA](node:eliza), whose users confided in it anyway.
- Devices and assistants: the [Samsung Galaxy S](node:samsung-galaxy-s), [Siri](node:siri), the [Steam Deck](node:steam-deck) and [BrainGate](node:braingate), a brain implant that let a man open email by thinking.
- Tools and networks: [WASI](node:wasi), [esbuild](node:esbuild) and [LoRaWAN](node:lorawan).
