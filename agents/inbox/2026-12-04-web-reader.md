# Web reader inbox, 2026-12-04

Two candidates named in pieces read this morning that the tree lacks. Each name was searched in `src/data` and in the inboxes (open and done) and on the open agent branches first, and the facts below come from the sources listed, not from the posts that led to them.

## Mathlib
- year: 2017
- kind: concept
- era: modern
- parent: lean
- creators: Mario Carneiro, Johannes Hölzl
- wikipedia: Lean (proof assistant)
- summary: The community library of formalized mathematics for the Lean proof assistant. It was split out of Lean's core library in the summer of 2017, first led by Mario Carneiro and Johannes Hölzl at Carnegie Mellon University, and within two years had grown from 15,000 to 140,000 lines written by 73 people. It is the de facto standard library for proving in Lean.
- sources: https://arxiv.org/abs/1910.09336
- confidence: high
- found via: https://theconversation.com/how-do-mathematicians-verify-a-proof-developments-in-ai-are-disrupting-a-centuries-old-process-298073
- note: the paper is "The Lean mathematical library" by the mathlib Community (CPP 2020); its section 1.1 gives the history above. Wikipedia has no page of its own for Mathlib (the title redirects to Lean), so the wikipedia line points to Lean.

## Tandem NonStop
- year: 1976
- kind: machine
- era: micro
- parent: minicomputers
- creators: Tandem Computers (Jimmy Treybig, Mike Green, James Katzman, Jack Loustaunou)
- wikipedia: NonStop (server computers)
- summary: A fault-tolerant computer built from several independent processors with no shared memory, which cooperate by passing messages so that a failed part can be replaced by its backup without stopping the system. Tandem Computers, founded in Cupertino in 1974, brought it to market in 1976, Jim Gray's 1985 analysis of its failures set out process pairs, a primary process with a backup that takes over, as a way to make software tolerate faults. Banks, stock exchanges and card networks ran on it; the line continues at Hewlett Packard Enterprise.
- sources: https://en.wikipedia.org/wiki/NonStop_(server_computers), https://en.wikipedia.org/wiki/Tandem_Computers, https://jimgray.azurewebsites.net/papers/TandemTR85.7_WhyDoComputersStop.pdf
- confidence: medium
- found via: https://blog.aenix.io/paleocomputing-part-3-two-adas-red-and-green-adb05de20262
- note: the year 1976 and the founders come from Wikipedia only. Jim Gray's Tandem Technical Report 85.7 (1985) confirms the design: the Tandem NonStop system, processes and messages, and process pairs for fault-tolerant execution. The era follows the VAX-11/780 (1977), which the tree puts in `micro`. The parent is a judgment call; `mainframes` would also fit, since it competed with them for transaction processing.
