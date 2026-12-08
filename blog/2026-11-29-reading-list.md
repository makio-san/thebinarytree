---
title: Reading list for 29 November
date: 2026-11-29
summary: Four pieces on the plain machinery under computing, from random keys and agent permissions to cooling water and the rules of a settings file.
---

Four pieces from a quiet holiday week. Each one looks past the headline to the unglamorous part that decides whether a thing works: where randomness comes from, what an agent is allowed to do, how hot a chip can run, and what a single character in a settings file means.

## P = NP. Now What? The Mathematics Was the Easy Part

*Ross Tramontano, on Medium, 28 November*

An engineer building open source [one-time pad](node:one-time-pad) software for an imagined world where [hard problems](node:cook-levin) are no longer hard finds that the encryption is the easy bit. Trust does not go away, it moves to random number hardware, storage, procedures and the person across the table. [Read it on Medium](https://medium.com/@rosstramontano/p-np-now-what-the-mathematics-was-the-easy-part-e8b4907b3426)

## Google Will Make AI Agents Use Its Workspace MCP Servers. The Gmail One Can't Send Email

*Al Smith, on Tech Stackups, 26 November*

A careful reading of Google's new API terms, which from February 2027 route AI agents to Workspace through its own [Model Context Protocol](node:model-context-protocol) servers. It sets out what each server can and cannot do, how an agent is classified through its [OAuth](node:oauth) client, and why independent developers get less than large partners. [Read it on Tech Stackups](https://techstackups.com/articles/google-workspace-ai-agents-mcp/)

## 45°C inlets just killed the chiller. Most people haven't noticed yet

*Dan Olds, on The Register, 26 November*

A report from the SC26 show floor on why chips that accept 45°C cooling water matter for [supercomputers](node:supercomputers) and data centres. Rooftop dry coolers can then do the job without chillers, which the author says cuts cooling energy sharply and outside water use even more. [Read it on The Register](https://www.theregister.com/hpc/2026/11/26/45c-inlets-just-killed-the-chiller-most-people-havent-noticed-yet/5311831)

## From MINI to YINI: How a Configuration Format Took Shape

*Marko Smithnen, on Medium, 28 November*

A short history of YINI, a settings format that began in 2024 as a stricter take on the old INI file. It follows how user feedback changed the meaning of one character, the `#`, from a section marker to a comment, and why the format kept only one way to write a list. [Read it on Medium](https://medium.com/@marko.seppanen/from-mini-to-yini-how-a-configuration-format-took-shape-b17c4cf33177)
