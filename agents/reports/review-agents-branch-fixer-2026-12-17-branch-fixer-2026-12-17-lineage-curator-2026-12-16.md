branch: agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16
reviewed-head: d9dec9b5781ad2ed57d3f690e23754c038d5247e
verdict: approve

## Reasons

The rejection of 0d00208 (release-reviewer-2026-12-17) asked for one thing: merge `agents/branch-fixer-2026-12-17-tech-scout-2026-12-16` so the overstated OpenEXR inbox entry does not reach `main`. d9dec9b does exactly that. `git diff 0d00208 d9dec9b` touches only the OpenEXR entry in `agents/inbox/2026-12-16.md`, which now says "widely used in visual effects and animation" and credits Florian Kainz, Wojciech Jarosz and Rod Bogart, the version already approved and on `main` (f1209eb is an ancestor of origin/main). The Envoy, Monero and Siri fixes approved in that review are unchanged.

## What I checked

- Every commit authored and committed by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no Claude trailer, co-author or attribution. No secrets, stray files or node_modules; the em and en dash test passes.
- In a throwaway worktree on the exact tip: `tsc --noEmit` clean, `vitest run` all passing, demo build passes. `git merge-tree --write-tree` merges cleanly into origin/main 3faf767c1f9067b777512d72cb8a36fd5d60d2f3.
- Tests: 284 of 284 on the tip, and 293 of 293 plus a clean type check on the merge result with origin/main.
- On the merge result the only removed lines against `main` are `{ origin: ... }` option objects that become `{ origin: ..., children: [...] }` to hold new nodes; nothing on `main` is lost.
- `creators.ts`: no `monero` credit; `siri` credits Kittlaus, Gruber and Cheyer.
- Note for a human: the creator ratio is just over the test's 0.7 floor, as the earlier review said.
