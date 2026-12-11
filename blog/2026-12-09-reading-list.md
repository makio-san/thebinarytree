---
title: Reading list for 9 December
date: 2026-12-09
summary: Five pieces from 7 and 8 December on old code that still carries weight, from a retired elliptic curve and two long lived Linux bugs to an office suite and AI in the analyst's chair.
---

Five pieces from 7 and 8 December. Three look at code that has carried the internet for decades and only now shows its age, one at an open source office suite having its best year, and one at how chatbots shape the judgment of the people who use them.

## P-256, Workhorse Elliptic Curve, Dies at 29

*int08h, on int08h.com, 7 December*

A mock obituary for P-256, the [elliptic curve](node:ecc) behind a large share of [TLS](node:tls-1-3) handshakes, passkeys and [DNS](node:dns) signatures, written after a week of rumours that it is broken. It is satire, but the facts it hangs on are real: the unexplained seed from 1997, the failed SafeCurves review, the PlayStation 3 nonce mistake and the long move to Ed25519. The post is under CC BY-SA 4.0. [Read it on int08h.com](https://www.int08h.com/post/p-256-obituary/)

## CVE-2026-143532: Linux TCP port hijack by unprivileged users

*Juan Agustin Niccolini, on the oss-security list, 7 December*

An advisory to the oss-security list explains how a 2017 speed-up in the [Linux](node:linux) [TCP](node:tcp-ip) code skipped a conflict check, letting any local user take over a port another program is listening on and receive its traffic. The advisory gives the commit that introduced it, the fix in 7.4-rc4 and a working proof of concept. [Read it on Openwall](https://www.openwall.com/lists/oss-security/2026/12/07/3)

## 21-Year-Old Linux Kernel Flaw Enables Firewall Bypass via Crafted IPv6 Packets

*The Orca Research Pod, on Orca Security, 7 December*

A clear write-up of a bug found by France's ANSSI in the [Linux](node:linux) code that reassembles [IPv6](node:ipv6) fragments for connection tracking. An offset kept in a single byte wraps to zero past 255, so the [firewall](node:firewall) records one port while the kernel delivers to another, and the bug has been there since January 2006. [Read it on Orca Security](https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/)

## Record number of downloads and donations for LibreOffice

*Italo Vignoli, on the TDF Community Blog, 7 December*

The Document Foundation reports that LibreOffice downloads rose from about 4 million a month in the summer to nearly 6 million in November, with donations up 71 percent on a year earlier. Vignoli ties the jump to new interest in open standards and in not depending on a few large vendors. [Read it on the TDF Community Blog](https://blog.documentfoundation.org/blog/2026/12/07/record-number-of-downloads-and-donations-for-libreoffice/)

## AI might be skewing intelligence analysts' thinking

*Stephen Coulthart, on The Conversation, 8 December*

A national security scholar starts from a report, partly written by a chatbot, that nearly led the US military to intercept the wrong ship. He argues that [large language models](node:llm) shape which hypotheses analysts consider and how sure they feel, noting that "AI is great at finding more of what you know", and borrows Donald Schön's idea of reflective practice from 1983 to teach students to notice it. The article is under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/ai-might-be-skewing-intelligence-analysts-thinking-295942)
