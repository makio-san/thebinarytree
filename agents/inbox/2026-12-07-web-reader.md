# Web reader inbox, 2026-12-07

One candidate named in the ESLint piece read this morning that the tree lacks. The name was searched in `src/data`, in the inboxes (open and done) and on the open agent branches first, and the facts below come from the sources listed, not from the post that led to it. The other technologies these pieces name are already in the tree or queued: ML-DSA in `agents/inbox/2026-12-01-2.md`, Ed25519 in `agents/inbox/2026-12-03-web-reader.md`, SSH in `agents/inbox/2026-11-21.md`.

## V8
- year: 2008
- kind: concept
- era: modern
- parent: javascript
- creators: Lars Bak
- wikipedia: V8 (JavaScript engine)
- summary: The JavaScript engine Google built for Chrome, released as open source on the day Chrome launched, 2 September 2008. It compiles JavaScript to machine code just in time instead of interpreting it, and its speed is what let Node.js take JavaScript onto the server.
- sources: https://v8.dev/blog/10-years, https://en.wikipedia.org/wiki/V8_(JavaScript_engine)
- confidence: high
- found via: https://github.com/eslint/eslint/discussions/21626
- note: the V8 team's own ten year post gives Lars Bak's hiring in autumn 2006, the open source release on 2 September 2008 and the first commit on 30 June 2008. Wikipedia names Bak as lead developer. `chrome` would also fit as the parent; `nodejs` sits under `javascript` and already mentions V8 in its summary.
