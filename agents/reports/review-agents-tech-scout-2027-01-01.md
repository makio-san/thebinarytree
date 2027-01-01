branch: agents/tech-scout-2027-01-01
reviewed-head: 749dd4603ba62ffea0af4c9c471434266ee76f18
verdict: reject

## Reasons

1. **Wrong open-sourcing year in `Vitess` summary** (`agents/inbox/2027-01-01.md` line 62): states that Vitess was *"created at YouTube in 2010 by Sugu Sougoumarane and Jiten Vaidya to scale MySQL horizontally, open-sourced in 2015, and graduated by the Cloud Native Computing Foundation in 2019"*, whereas YouTube open-sourced Vitess in **2012** (first public commit 25 February 2012 per `https://www.cncf.io/projects/vitess/`, migrated to GitHub `vitessio/vitess` in June 2013); 2015 was when external adoption by companies such as Slack, Square, and JD.com took off (`vitessio/vitess` `README.md`).
2. **Anachronistic v1/v2 phrasing on `Linkerd`, missing live Wikipedia title on `Buck2`, and incomplete creators on `DSPy`** (`agents/inbox/2027-01-01.md` lines 51, 108, and 131): `Linkerd` (dated 2016) states *"Written with a Rust data plane micro-proxy"* without noting that the Rust micro-proxy arrived in Linkerd 2 (2018) rather than the original 2016 Scala/Finagle release; `Buck2` is marked `wikipedia: none` despite the live English Wikipedia article `Buck (software)` (page 50129389, whose lead directly covers Buck2 alongside Buck1); and `DSPy` omits senior co-author `Christopher Potts` (`arXiv:2310.03714`).

All twenty-four primary source URLs return HTTP 200, and the remaining candidate years, parent IDs, and summaries (`Open Policy Agent`, `containerd`, `KubeVirt`, `Crossplane`, `ScyllaDB`, `WebTransport`, `QLoRA`, and `Pydantic`) were verified against primary sources and Wikipedia.

## Checked

- Both commits ahead of `origin/main` (`a675739e2c09eaaf3efb2208c33a59472e7bf39f` and `749dd4603ba62ffea0af4c9c471434266ee76f18`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `749dd46`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (318 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/tech-scout-2027-01-01` exits 0 (`77405b3fdcb5b34da43e93546654049ab2cb6675`).
- Note for `branch-fixer`: **do not open a separate fixer branch for this scout branch**. `agents/lineage-curator-2027-01-01` (`8cf6ae723f896f2afe4e3614f0a245197242721d`) already builds directly on top of `749dd4603ba62ffea0af4c9c471434266ee76f18`, fixes `vitess`, `linkerd`, `dspy`, and `buck2` in `src/data/`, archives `agents/inbox/2027-01-01.md` to `agents/inbox/done/2027-01-01.md`, and is approved in this same review run; once `release-merger` merges `agents/lineage-curator-2027-01-01`, `749dd460` will be contained in `origin/main`.
