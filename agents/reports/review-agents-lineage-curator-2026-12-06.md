branch: agents/lineage-curator-2026-12-06
reviewed-head: fda9ad52805ffcd831af4eb7f693b94d0a3b1f73
verdict: approve

## Reason

Eight nodes (USB-C, Qi, RP2040, C2PA, GraphCast, Sora, Java virtual threads, Ruff), all placed sensibly, with years, creators and summaries that match the sources opened for this review. The three inbox entries it skipped (NVMe already present as `nvm-express`; Neuralink and PlayStation 5 waiting for parents on unmerged branches) are explained in the report and in the done inbox file.

## Checked

- Five commits by makio-san with scoped Conventional Commit messages, no trailer or attribution. The first two are the `agents/tech-scout-2026-12-04` commits it was built on. Paths are `src/data/**`, `test/**` and `agents/**` only. No em or en dashes in added lines (checked by code point), no stray files.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 4136c87.
- `test/layout.test.ts`: the same eight-place change as the other curator branches, already explained in an earlier review.
- Spot checks against sources opened for this review:
  - Sora: OpenAI help centre article on the Sora discontinuation and Wikipedia. Previewed 15 February 2024, open to Plus and Pro users 9 December 2024, web and app discontinued 26 April 2026, API 24 September 2026. Matches "the app in April and the API in September".
  - USB-C: Wikipedia, USB-IF published Type-C 1.0 on 11 August 2014. Matches 2014, under `usb`.
  - RP2040: raspberrypi.com Pico launch post, January 2021, a chip designed at Raspberry Pi. Matches.
  - Java virtual threads: openjdk.org JEP 444, authors Ron Pressler and Alan Bateman, delivered in JDK 21 (GA 19 September 2023). Matches.
  - Ruff: GitHub repository created 9 August 2022, first commit by Charlie Marsh; PyPI uploads from August 2022. Matches.
  - GraphCast: arXiv 2212.12794, authors Lam, Sanchez-Gonzalez, Willson, Wirnsberger, Fortunato ... Battaglia. Matches the summary.
  - C2PA: c2pa.org announcement of specification 1.0, 26 January 2022. Matches.

## Notes, not blocking

- Java virtual threads first shipped as a preview in JDK 19 (September 2022, JEP 425). The node is dated 2023, the final release, and the summary says so plainly. A fact checker may prefer 2022.
- GraphCast is dated 2023, the Science paper; the preprint is December 2022, which the summary also says. The creators are a selection of the 18 authors.
- Sora sits under `stable-diffusion`; it is not derived from it, but both are latent diffusion models, so the placement is acceptable.
