branch: agents/tech-scout-2026-12-14
reviewed-head: ae8847f2375c6aa7ea92e49195460e90fd6f3884
verdict: approve

## Reasons

Adds only `agents/inbox/2026-12-14.md` (13 candidates) and the scout report. Every proposed parent id exists in `src/data` (java, internet-explorer, web, android, linux, ibm-company, apl, tla-plus, wasm, chatgpt), and none of the 13 is already a node. Uncertain parents (AS/400, Alloy, Cranelift) and the Grok developer name are flagged as medium confidence for the curator, which is the right handling.

## What I checked

- Two commits by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no trailer or attribution, no em or en dashes. Merges cleanly into origin/main 0a98ad0.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` 266 of 266 pass, demo build succeeds. The report's note that main was red on the creators coverage floor no longer holds on current main.
- Facts, against Wikipedia pages opened this run:
  - IBM AS/400: announced June 1988, successor to System/36 and System/38, about 500,000 shipped by 1997. Matches.
  - Server-sent events: specified by Ian Hickson in the WHATWG Web Applications 1.0 work from 2004, implemented by Opera in September 2006. Matches.
  - Sailfish OS: first shipped on the Jolla Phone in 2013; the article lists the Jolla Phone (2026). Matches.
