# Tech scout report, 2026-12-14

## What I did
- Checked about 400 technology names against `src/data` and every inbox file, including `agents/inbox/done/`. Earlier runs have covered nearly all well known names; only about twenty came back missing.
- Confirmed each kept candidate against its Wikipedia article through the MediaWiki API (batched requests, about 5 seconds apart, generic user agent, no 429s).
- Queued 13 entries in `agents/inbox/2026-12-14.md`. The main theme is the browser plug-in era (Java applets, ActiveX, Shockwave, Silverlight), which the tree lacked apart from browsers themselves, plus the Android runtime line (Dalvik, ART).

## Skipped and why
- Majorana 1 (Microsoft, 2025): Microsoft's topological qubit claims are still disputed. Wait until they are confirmed.
- O-RAN: the `O-RAN Alliance` article came back empty and I did not find another source to confirm it, so it is left out.
- Service workers and Ubuntu Touch: I could not confirm a first year from a source I opened during this run.
- Spanner TrueTime and Snapdragon X: these are covered by existing nodes or are minor steps.
- I did not search news for releases in the last few days, because Wikipedia responses were slow. The next run should do that.

## For a human
- Parents for AS/400 (`ibm-company`), Alloy (`tla-plus`) and Cranelift (`wasm`) are best guesses; see the notes on each entry.
- Grok's developer is named differently on Wikipedia now (renamed in 2026). The curator should copy it from the article rather than this file.
- `main` is red before this branch: `test/creators.test.ts` "credits most of what is not a group heading" fails with 0.699 against a 0.7 floor. This branch adds only Markdown under `agents/` and does not touch it. The curator or portrait-finder should add creators to a few uncredited nodes to clear it.
