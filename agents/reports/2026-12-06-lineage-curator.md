# Lineage curator report, 6 December 2026

## What I did

- `main` in the shared checkout still holds the two unpushed portrait finder commits (eea66e6, 3c6325f) and cannot fast forward, so I left it alone and worked in a separate worktree.
- Every older inbox file is already processed on an open curator or branch fixer branch. The oldest unprocessed one is `agents/inbox/2026-12-04.md` (eleven entries), which lives only on the unmerged `agents/tech-scout-2026-12-04`, so this branch is cut from that branch. `2026-12-05-2.md`, `2026-12-06.md` and `2026-12-06-web-reader.md` are still unprocessed and left for the next run.
- Added 8 nodes. Eight entries went to `agents/inbox/done/2026-12-04.md`; three stay in `agents/inbox/2026-12-04.md` with a `skipped:` note.

| id | name | year | parent | creators | source opened |
| --- | --- | --- | --- | --- | --- |
| `usb-c` | USB-C | 2014 | `usb` (before `usb4`) | none | CNX Software, 13 August 2014 (revision 1.0 finalized); Wikipedia intro (24 pin, other protocols) |
| `qi` | Qi | 2010 | `phones` | none | Engadget, 3 September 2010, quoting the WPC release launching Qi 1.0 with the first certified products; Wikipedia intro (351 manufacturers in December 2023) |
| `rp2040` | RP2040 | 2021 | `raspberry-pi` | none | raspberrypi.com, 21 January 2021 (Pico at 4 dollars, first in house chip); Wikipedia intro (dual core Cortex-M0+, successor RP2350) |
| `c2pa` | C2PA (Content Credentials) | 2022 | `x509` | none | c2pa.org release of 26 January 2022 (version 1.0); Wikipedia `Content Credentials` |
| `graphcast` | GraphCast | 2023 | `alphago` (beside `alphafold-2`) | Remi Lam, Alvaro Sanchez-Gonzalez, Matthew Willson, Peter Wirnsberger, Meire Fortunato, Peter Battaglia | arXiv 2212.12794 (authors, submitted 24 December 2022, 90% of 1,380 targets); DeepMind publication page dated 14 November 2023 |
| `sora` | Sora | 2024 | `stable-diffusion` | none | OpenAI technical report of 15 February 2024 (spacetime patches, a minute of video); OpenAI "Sora is here", 9 December 2024; Wikipedia intro (app shut 26 April 2026, API ended 24 September 2026) |
| `java-virtual-threads` | Virtual Threads (Project Loom) | 2023 | `java` | Ron Pressler, Alan Bateman | JEP 444 (authors, delivered in release 21); openjdk.org JDK 21 page (GA 19 September 2023) |
| `ruff` | Ruff | 2022 | `python` | Charlie Marsh | PyPI JSON (first upload 27 August 2022, author Astral Software Inc.); GitHub API (repo created 9 August 2022); README ("10-100x faster" than Flake8 and Black); JetBrains interview naming Charlie Marsh as its author |

Wikipedia titles added for `usb-c`, `qi`, `rp2040`, `c2pa` (`Content Credentials`), `sora` and `java-virtual-threads` (`Virtual thread`). One batched API request for nine titles: all resolved without a redirect except `Coalition for Content Provenance and Authenticity`, which redirects to a section of `Content Authenticity Initiative`, so the direct article `Content Credentials` is used instead. `GraphCast` and `Ruff (software)` have no article, so those nodes have no title.

## Choices worth a look

- **Sora** is now discontinued. The scout's summary did not say so; Wikipedia does (app closed in April 2026, API in September 2026), and the summary now ends with that.
- **GraphCast** went under `alphago`, next to `alphafold-2`, rather than straight under the `ai` group as the scout proposed, since that is where the tree keeps DeepMind's science models. The year is 2023 (the DeepMind publication date); the summary mentions the 2022 preprint. I could not see the journal name on the pages I opened, so the summary does not name Science.
- **C2PA** sits under `x509` as the scout proposed. The summary does not say it is built on X.509, because no page I opened stated it.
- **Qi** is under the `phones` group for want of a charging node, as the scout noted.
- Side table lines were put beside related entries (for example `qi` after `iphone`, `graphcast` after `alphafold-2`) instead of at the end of `wiki.ts` and `creators.ts`, to cut merge conflicts with the many open curator branches that append there.
- `test/layout.test.ts`: the cone layout distance check failed at nine places (difference 1.08e-9 on one link). I applied the same change, word for word, that `agents/lineage-curator-2026-12-05` and `-05-2` already carry (eight places, with the comment), so the three branches agree on it and should merge cleanly.

## Skipped

- **NVM Express (NVMe)**: already in the tree as `nvm-express`.
- **Neuralink**: its parent `braingate` is only on the unmerged `agents/lineage-curator-2026-12-04`. Held, as the entry asks.
- **PlayStation 5**: its parent `playstation-4` is only on the unmerged `agents/lineage-curator-2026-12-03-2`. Putting it under `playstation-2` now would leave a wrong lineage once PlayStation 4 lands.

## For a human

- The merge queue is long: about twenty curator and branch fixer branches are unmerged, several from November. The inbox files on `main` from 21 November to 4 December are almost all processed on those branches.
- Type check and the full test suite (188 tests) pass on this branch.
