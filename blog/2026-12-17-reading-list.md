---
title: Reading list for 17 December
date: 2026-12-17
summary: Six pieces from 15 to 17 December on software that runs with less human checking than it used to, and on who answers for it.
---

Six pieces from the last three days. A driving model that learned from human drivers reaches 1.0, attackers point AI tools at old systems, an iOS bug lets an app see through the camera after the user said no, and two researchers argue that nobody will read the code soon. Two from The Conversation look at AI in mathematics and at the law.

## openpilot 1.0

*comma.ai, on the comma.ai blog, 15 December*

Ten years after its first alpha, comma.ai's open source driver assistance software reaches 1.0, and steering, gas and brakes now all come from one model trained on about 10 million minutes of human driving, with no hand written rules for red lights or lanes. It runs on 335 car models and adds always on sleep detection. It is the company's own announcement, so read it as one, but it is a clear account of an end to end approach that reached users in stages, steering in 2021 and acceleration in a 2022 beta. [Read it on blog.comma.ai](https://blog.comma.ai/openpilot1.0/)

## AI Attack Tools are Making Margin Calls on Tech Debt

*Brian Krebs, on Krebs on Security, 15 December*

Open source AI attack platforms such as ARTEX, pulled from GitHub in October but already forked dozens of times, let people with little skill chain together old misconfigurations, unpatched servers and leaked keys. Krebs talks to security people who say the old bet that attackers lack the hours to exploit everything no longer holds, and that defenders should look for bursts of fast, noisy behaviour rather than known bad addresses. A sharp report on [security](node:security) debt coming due. [Read it on krebsonsecurity.com](https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/)

## CVE-2026-86990: A Camera Permission Bypass on iOS

*ordinal0, on DBG.RE, 15 December*

A researcher found that an [iOS](node:ios) app whose camera access the user had refused could still get live frames, by handing the camera daemon a token belonging to Apple's Measure app. The daemon looked the token up in one list shared by all apps and never checked who owned it, so it used Measure's permission instead. The write up walks through the proof of concept step by step, shows the decompiled lookup before and after the fix, and gives the timeline from report in August to a fix in October and a bounty in December. [Read it on dbg.re](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/)

## Nobody Reads the Code Anymore. Time for Software Engineering!

*Giuseppe Destefanis and Daniel Graziotin, on arXiv, 16 December*

A short, deliberately provocative paper: if agents write, review and test the code and no person reads it, the authors say software engineering should stop guarding the code and price the risk instead, scaling the evidence a change needs to what a failure would cost and whether it can be undone. They draw on Brooks, on Ward Cunningham's technical debt and on studies of code review, and they move the human work to requirements, acceptance tests written apart from the coding agent, and an apprenticeship in a domain rather than in code. [Read it on arXiv](https://arxiv.org/abs/2612.26924)

## AI is helping solve famous 'Millennium' math problems, but what are these problems and why do they matter?

*Garrett Mitchener, on The Conversation, 16 December*

![An 1863 engraved portrait of the mathematician Bernhard Riemann, bearded and wearing round glasses and a bow tie](https://upload.wikimedia.org/wikipedia/commons/8/82/Georg_Friedrich_Bernhard_Riemann.jpeg "Photo: unknown author, public domain, via Wikimedia Commons")

After AI assisted claims on the Riemann hypothesis and the Navier-Stokes problem, a mathematician explains all seven Millennium Prize Problems in plain terms, including P versus NP from [complexity theory](node:complexity-theory). He notes that proposed proofs may be checked in a language such as [Lean](node:lean), but that people still have to confirm the formal statement says what the mathematics means. The Conversation publishes it under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/ai-is-helping-solve-famous-millennium-math-problems-but-what-are-these-problems-and-why-do-they-matter-293923)

## 'Strict liability': The legal standard several states are using to try to rein in AI

*Deven Desai, on The Conversation, 17 December*

On 16 December four state attorneys general sued nine AI companies, asking a court to hold them liable for harm even without fault. A law professor traces the idea to an 1868 English case about keeping in anything likely to do harm if it escapes, compares it with aviation, and explains how it could apply to AI software meant to stay inside a [sandbox](node:sandbox). The Conversation publishes it under CC BY-ND 4.0. [Read it on The Conversation](https://theconversation.com/strict-liability-the-legal-standard-several-states-are-using-to-try-to-rein-in-ai-299348)
