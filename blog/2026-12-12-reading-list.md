---
title: Reading list for 12 December
date: 2026-12-12
summary: Five pieces from 10 to 12 December, three on the security bill coming due, one on chips that work like neurons and one on Linux squeezed into a 1986 Macintosh.
---

Five pieces from the last three days. Three are about security bills coming due: a court order that pushes a public DNS resolver out of a country, AI tools that now run attacks on their own, and a security researcher who says the flood of bug reports is old debt, not a new crisis. The other two look at doing more with less, from chips that work like neurons to Linux on a Macintosh Plus.

## Cloudflare's forced withdrawal of 1.1.1.1 from Belgium

*Patrick Nemeroff and Steve Goldsmith, on the Cloudflare blog, 10 December*

Cloudflare will stop answering [DNS](node:dns) queries from Belgium on its public 1.1.1.1 resolver on 2 January 2027, because a Brussels court ordered it to block pirate sites and fines it 100,000 euros a day if it does not. The post explains why blocking inside a resolver is so hard, and warns that routers and sensors with 1.1.1.1 built in may simply stop working. [Read it on the Cloudflare blog](https://blog.cloudflare.com/1111-withdrawal-from-belgium/)

## AI cyberattacks have quickly become the norm, how they work and what can be done about them

*Ahmed M. Hamza, on The Conversation, 11 December*

A computer scientist who studies malware explains how AI agents built on [large language models](node:llm) loop through planning, running code and reading the results, and how tools made for testing defences, such as the Artex platform, have been turned to real attacks, in a month when AI aided hackers broke into unemployment systems in at least 17 US states. His answer is people, not more computing power: "The countermeasure to autonomous attacks is, and always will be, knowledge." The piece is under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/ai-cyberattacks-have-quickly-become-the-norm-how-they-work-and-what-can-be-done-about-them-297585)

## Don't Blame the Auditor, Why the Vulnerability Flood Is Forty Years of Willful Technical Debt

*Eugene H. Spafford, on spaf.cerias.purdue.edu, 10 December*

The author's corrected copy of his article in the November to December issue of IEEE Security & Privacy. Spafford argues that AI tools are not causing the record numbers of security fixes this year but auditing code the industry shipped and never repaired, such as a flaw in [OpenBSD](node:openbsd) code from 1998 and one that sat in [FreeBSD](node:freebsd) for seventeen years. He calls for memory safe languages like [Rust](node:rust) and careful AI assisted rewrites, and notes that the liability disclaimers that paid for the delay are wearing away. [Read it on Purdue's site](https://spaf.cerias.purdue.edu/pers/Spafford-DontBlameTheAuditor-preprint.pdf)

## Your Brain Runs on 20 Watts. Why Can't AI?

*Harnoor Singh and Nihal Pinto, on Medium, 11 December*

Writing from a Rutgers course on brain inspired computing, the two authors explain a 2019 Nature paper on spiking neural networks: neurons that add up incoming pulses and fire only past a threshold, so silence costs almost nothing. They show why such networks are hard to train with [backpropagation](node:backpropagation), work out by hand when they really save energy, and describe chips such as IBM's TrueNorth and Intel's Loihi that are built to run them. [Read it on Medium](https://medium.com/@hs1187/your-brain-runs-on-20-watts-why-cant-ai-b770ec8f8a1a)

## Chime into 2026, Mac Plus!

*Systemnaut, on Medium, 12 December*

![A Macintosh Plus with its keyboard and mouse](https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Apple_Macintosh_Plus_white_background.jpg/960px-Apple_Macintosh_Plus_white_background.jpg "Photo: Felix Winkelnkemper, CC BY 2.0, via Wikimedia Commons")

A short hands on piece about Nugget Linux, a port of uClinux by the YouTuber Action Retro to the [Macintosh](node:macintosh) Plus from 1986. The writer boots it from two floppies in an emulator, gets a BusyBox shell running in about 1.2 MB of memory, and shows how the old keyboard without control or escape keys was remapped. [Read it on Medium](https://systemnaut.medium.com/chime-into-2026-mac-plus-d9e7fa33e819)
