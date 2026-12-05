---
title: Reading list for 5 December
date: 2026-12-05
summary: Five pieces on where things in computing came from, from a Babylonian tablet and a lost Pentagon language to the name of a whole field, and one on a key nobody checked.
---

Five pieces from 2 to 4 December. Three go a long way back, one asks what a field should be called, and one is a careful account of a security flaw that was almost caught early.

## Before the Machines: The Recipe, the Abacus, and the Dream of Calculating

*Thiago Nogueira, on Medium, 3 December*

![The clay tablet YBC 7289, front and back, with a square, its diagonals and numbers in base 60](https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/YBC-7289-OBV-REV.jpg/960px-YBC-7289-OBV-REV.jpg "Photo: A. Urcia, Yale Peabody Museum, CC0, via Wikimedia Commons")

The first part of the series whose second part was in the 4 December list starts with a Babylonian tablet that works out the square root of 2 in base 60, wrong by less than one part in a million, and walks from written recipes to the [Euclidean algorithm](node:euclidean-algorithm), the [abacus](node:abacus), al-Khwarizmi, the [Pascaline](node:pascaline) and Leibniz. It ends with Babbage's [Difference Engine](node:difference-engine) and [Analytical Engine](node:analytical-engine), and is careful about what [Lovelace's notes](node:lovelace-notes) did and did not do first. [Read it on Medium](https://medium.com/@pablicio/before-the-machines-the-recipe-the-abacus-and-the-dream-of-calculating-423629fb46be)

## Paleocomputing, part 4: Two more Adas, rebuilding the blue and yellow languages the Pentagon rejected in 1978

*Timur Tukaev, on the Ænix blog, 4 December*

The two designs that lost the [Ada](node:ada) competition in its first round, Blue from SofTech and Yellow from SRI, survive in a 4,575 page volume of 1978 that the Defense Department's archive scanned at an enthusiast's request. Tukaev checked every program against the page images, built compilers for both and runs the same programs in all four colour coded languages. The surprise is Blue's parallel block, which reports a failed branch to whoever started it: what is now called structured concurrency, and something Ada 83 lacked. [Read it on blog.aenix.io](https://blog.aenix.io/paleocomputing-part-4-two-more-adas-blue-and-yellow-a71048bf94a5)

## From the first clamshell laptop to a file format that changed everything: Adobe veteran Bob Wulff looks back on a historic career

*Wes Fenlon, on the Computer History Museum blog, 4 December*

![A GRiD Compass laptop in a display case at the National Air and Space Museum](https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/GRiD_Compass_at_National_Air_and_Space_Museum_%281%29.jpg/960px-GRiD_Compass_at_National_Air_and_Space_Museum_%281%29.jpg "Photo: inazakira, CC BY-SA 2.0, via Wikimedia Commons")

A short guide to a new oral history. Wulff wrote system software for the [GRiD Compass](node:grid-compass) portables, then joined Adobe in 1989 and became known as the Windows guy in a company of Mac users. That is how he ended up porting John Warnock's document demo in three days for a meeting with IBM, and then leading the engineering of Acrobat, which shipped with the and the [PDF](node:pdf) in 1993. The full interview, in video and transcript, is linked from the post. [Read it on computerhistory.org](https://computerhistory.org/blog/bob-wulff-acrobat-pdf-oral-history/)

## Where the name artificial intelligence came from and why super intelligence is something else altogether

*Ambuj Tewari, on The Conversation, 2 December*

A statistician traces the name from McCarthy's 1955 proposal for the [Dartmouth workshop](node:dartmouth-workshop), chosen partly to set the field apart from [cybernetics](node:cybernetics), past the rival terms machine intelligence and complex information processing. He then sets out why he thinks super intelligence, the name a US executive order of 29 September asked federal agencies to use, describes a hypothetical level of ability rather than a field of research. The article is licensed CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/where-the-name-artificial-intelligence-came-from-and-why-super-intelligence-is-something-else-altogether-294632)

## How I almost found the eMudhra d=4 Private Key

*Hanno Böck, on his blog, 3 December*

Several issuing certificates of the certificate authority eMudhra used [elliptic curve](node:ecc) keys whose private value was a tiny number, so anyone could work it out. Böck, who writes a tool that scans public keys for known weaknesses, explains how a bug report in his own tracker had proposed exactly the check that would have found them, eleven months before others did. An honest look at how such flaws slip through, with a side story about RSA keys that turned out to be just as broken. [Read it on blog.hboeck.de](https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html)
