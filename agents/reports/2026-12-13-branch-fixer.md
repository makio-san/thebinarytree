# Branch fixer, 13 December 2026

## Fixed

### agents/blog-writer-2026-12-12 (`a41da1f`), on `agents/branch-fixer-2026-12-13-blog-writer-2026-12-12`

The review gave three reasons, all in `blog/2026-12-12-generative-models-and-the-network-toolbox.md`. Only those three sentences changed.

1. ILOVEYOU's author "was never charged". Now: "whose author saw the charges against him dropped, because the Philippines had no law against hacking." Sources opened: Wikipedia, ILOVEYOU (he was charged under the Access Device Regulation Act and with malicious mischief, and prosecutors dropped all charges), and Computerworld, "Love bug virus charges reportedly dropped" (August 2000). This also matches the `iloveyou` summary on main.
2. Wireshark is listed under "The security lineage". `wireshark` is in `src/data/branches/networks.ts`, so the sentence now reads "The security and network lineages gained the standard toolbox."
3. "Most of them" overstated 15 of 32 nodes. Now "Almost half of them".

Type check clean, 257 of 257 tests pass.

## Left

- `agents/tech-scout-2026-11-22-2`, `agents/code-health-2026-11-22`: superseded, as earlier reports say.
- `agents/preview-refresher-2026-12-03`, `-12-04`, `-12-06`: superseded by the preview on main; the reviews say to redraw rather than merge an old image.
- `agents/blog-writer-2026-12-08` and `agents/branch-fixer-2026-12-09-blog-writer-2026-12-08`: superseded by the 9 December post; the review says not to take it again.
- `agents/lineage-curator-2026-11-29`, `-11-29-2`, `-12-05`, `-12-05-2`, `-12-10-2` and the older fixer branches for them: each is contained in an approved `branch-fixer` branch waiting for the merger.
- Every other rejected branch is already in main.

## For a human

Deleting the superseded branches listed above on origin would shorten the list every run reads.
