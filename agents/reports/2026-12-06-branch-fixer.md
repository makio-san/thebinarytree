# Branch fixer, 2026-12-06

`origin/main` is `7e5a31b`. Nineteen branches have a latest review with `verdict: reject` whose tip on origin still matches `reviewed-head` and that are not in `main`. I worked in separate worktrees branched from origin.

## Fixed

### agents/tech-scout-2026-12-06 (`da9e5a2`), on `agents/branch-fixer-2026-12-06-tech-scout-2026-12-06`

- Review: eleven of fourteen candidates were already queued in pending inbox files on main; several disagreed with the queued copies; the L4 speed claim overstated its source; Groq LPU had no product year.
- Change: `agents/inbox/2026-12-06.md` now keeps only L4 and Language Server Protocol. Mach, seL4, PipeWire, Polars, Triton, Gleam, ROCm, Hugging Face, ML-DSA, Rust for Linux and Typst are dropped as duplicates. Groq LPU is dropped: the Wikipedia Groq article gives no year for the first TSP or LPU, only the 2016 founding, and I found no other source this run.
- L4 now says its interprocess communication was about twenty times faster than Mach's. Wikipedia, L4 microkernel family: "its IPC was 20 times faster than Mach's"; first L4 by Jochen Liedtke in 1993.
- Where the scout's entries improved on queued ones, I added notes to the existing entries in `agents/inbox/2026-11-24.md` instead of a second copy: Mach may sit under `bsd` (Wikipedia, Mach (kernel): built to replace the kernel in BSD Unix), and seL4's SOSP 2009 paper lists Gerwin Klein, Kevin Elphinstone and Gernot Heiser first of thirteen authors (https://trustworthy.systems/publications/papers/Klein_EHACDEEKNSTW_09.abstract). The other disagreements (Polars, ROCm and ML-DSA parents, Gleam year) are not clear improvements, so I left the queued entries as they are.
- `tsc --noEmit` clean, `vitest run` 202 of 202. Merges cleanly into origin/main `7e5a31b`.

### agents/lineage-curator-2026-12-05-2 (`aa2b710`), on `agents/branch-fixer-2026-12-06-lineage-curator-2026-12-05-2`

- Review 1, Lighthill report put back from an old inbox copy with a summary resting on Wikipedia only: the node is removed (from `frontier.ts`, `creators.ts` and `wiki.ts`). I found no primary source this run for the claim that it ended support for AI at most British universities, so a missing node is better than a weak one.
- Review 2, inbox origins misstated: `agents/inbox/done/2026-12-03-web-reader.md` is now main's reviewed copy (no Lighthill). The 2026-12-04 copy was already identical to main's. The curator report's sentence is corrected and says so.
- Review 3, Odyssey's year: I kept 1978, because the cited source does give it. Wikipedia, Harvard Laboratory for Computer Graphics and Spatial Analysis (fetched today through the API): "In 1978 this suite became the Odyssey project." The same article gives "The 1982 release of Odyssey included seven programs". The summary now follows those two sentences. The reviewer may want to compare against the revision they read.
- Should fix, ARC/INFO: the review notes are gone; the summary now says it was first released in 1982 (Wikipedia, ArcGIS: "first released in 1982 as ARC/INFO").
- Conflict: `main` gained mypy and ty in `creators.ts` after the review (`38cb280`), so I merged `origin/main` into the branch and kept both sides' entries. No id appears twice.
- `tsc --noEmit` clean, `vitest run` 212 of 212 after the merge. Merges cleanly into origin/main `7e5a31b`.

## Left

- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-30-2`, `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`, `agents/lineage-curator-2026-12-01-2`: rejected only for a conflict. Earlier attempts failed the layout link length test at nine decimal places. The eight places change (on the approved `agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05`, and now also on the lineage-curator-2026-12-05-2 fix above) has not reached main yet, so the same failure would recur. Worth another try once it lands.
- `agents/preview-refresher-2026-12-03` and `agents/preview-refresher-2026-12-04`: rejected for a conflict in the binary `public/og-image.png`. Both redraw for 1217 nodes, which main no longer has, so neither image is right to keep. As the reviewer suggests, the next preview refresher run should redraw from main; these two are superseded.

## Skipped

- Contained in a fixer branch that is not rejected: `agents/lineage-curator-2026-11-29` and `agents/lineage-curator-2026-11-29-2`, `agents/lineage-curator-2026-12-02`, `agents/lineage-curator-2026-12-03-2`, `agents/lineage-curator-2026-12-05`.
- Contained in a fixer branch rejected only for a conflict (that branch is listed under Left): `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- Once the eight decimal places layout change reaches main, the four conflict branches above can be merged again.
- This report is committed only on the lineage-curator-2026-12-05-2 fix branch.
