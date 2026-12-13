# Branch fixer, 2026-12-05

`origin/main` is `4136c87`. Since the last fixer run (`5b1efb2`) it gained 27 commits, all blog, agent reports and the link preview; nothing under `src/` or `test/` changed. Twenty two branches have a latest review with `verdict: reject`. Every tip on origin still matches its `reviewed-head`.

## Fixed

### agents/web-reader-2026-12-05 (`ccdab69`), on `agents/branch-fixer-2026-12-05-web-reader-2026-12-05`

- Review: the Bob Wulff item said Acrobat "shipped with the and the PDF in 1993", a broken sentence.
- Change: it now reads "which shipped with the [PDF](node:pdf) format in 1993." I opened the Computer History Museum post (https://computerhistory.org/blog/bob-wulff-acrobat-pdf-oral-history/), which says the team "would eventually ship Acrobat in 1993" and describes Wulff as leading the team that created Acrobat and the PDF. Nothing else on the branch changed.
- `tsc --noEmit` clean, `vitest run` 193 of 193. Merges cleanly into `origin/main`.

### agents/lineage-curator-2026-12-05 (`6a50afd`), on `agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05`

- Review: `spdx` was dated 2021, the year of ISO/IEC 5962:2021, not the year SPDX appeared.
- Change: the year is now 2011 and the summary adds that version 1.0 came out of a Linux Foundation workgroup in August 2011, keeping the ISO standard of August 2021. Sources opened: the SPDX project history (https://spdx.dev/about/overview/: drafting from 2010/02, name announced 2010/08, SPDX 1.0 in 2011/08) and the Linux Foundation press release of 17 August 2011 announcing version 1.0 (https://www.linuxfoundation.org/press/press-release/spdx-workgroup-releases-software-package-data-exchange-standard-to-widespread-industry-support). The parent, Linux Foundation (2007), is still older. Nothing else changed; the layout test change on this branch was confirmed by the reviewer and is untouched.
- `tsc --noEmit` clean, `vitest run` 188 of 188. Merges cleanly into `origin/main`.

## Left

These four were rejected only for a conflict with `main`. The first fixer run of 2026-12-03 resolved each conflict, but the merged tree failed "places every child exactly one link length from its parent" in `test/layout.test.ts` (nine decimal places) and the merges were aborted. `src/` and `test/` on `main` have not changed since, so the same failure would recur; I did not repeat the attempt:

- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`
- `agents/lineage-curator-2026-11-30-2`
- `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`
- `agents/lineage-curator-2026-12-01-2`

`agents/lineage-curator-2026-12-05` relaxes that assertion to eight places with an explanation, and the reviewer confirmed it is needed. Once that branch (through the fix branch above) reaches `main`, these four should be worth another conflict merge.

## Skipped

- Already in `main`: `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-11-22`, `agents/lineage-curator-2026-11-25-2`, `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`, `agents/web-reader-2026-12-03`.
- Contained in a fixer branch rejected only for a conflict: `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`.
- Contained in a fixer branch that is not rejected: `agents/lineage-curator-2026-11-29` and `agents/lineage-curator-2026-11-29-2` (both in `agents/branch-fixer-2026-12-03-lineage-curator-2026-11-29-2`; the 11-29-2 conflict rejection of today should be handled there if that branch also stops merging), `agents/lineage-curator-2026-12-02`, `agents/lineage-curator-2026-12-03-2`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- The layout tolerance still blocks four branches until `agents/lineage-curator-2026-12-05` (or a code-health change to `hyperbolicDistance` precision) lands.
- The local `main` in `/Users/esma/Developer/the-binary-tree` is still two commits ahead of `origin/main` (`eea66e6`, `3c6325f`, the portrait finder run of 2026-12-03 committed onto `main` and on no remote branch), so `git pull --ff-only` fails there. I worked in separate worktrees and left it alone.
- This report is committed only on the `lineage-curator-2026-12-05` fix branch.
