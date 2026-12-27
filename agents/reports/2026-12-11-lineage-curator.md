# Lineage curator, 2026-12-11

Branch `agents/lineage-curator-2026-12-11`, cut from `main` at `e597e2b`. Four nodes added.

## Which inbox files

No new scout file since the second run of 2026-12-10 (`agents/tech-scout-2026-12-11` has no commits yet). Every open inbox file with unprocessed entries is already taken by an unmerged curator or branch fixer branch (checked with `git diff origin/main...<branch> -- agents/inbox`). The rest hold only skipped entries, so this run went back over those to see whether their reasons still hold.

Three were held back only because the layout precision test failed at a 5e-10 tolerance. `test/layout.test.ts` now checks to eight places, so they were retried and pass. A fourth, Regular expression, was skipped as a duplicate of an unmerged branch, but that branch has since merged without the node, so it was still missing from `main`. Every id was searched in `src/data` on `main` and on every unmerged `agents/*` branch first.

## Added

Facts checked today against the Wikipedia articles (one batched API request, plus one for the Regular expression history section) and the npm registry for esbuild.

| Node | Parent | Year | Checked |
| --- | --- | --- | --- |
| `regular-expression` | `theory` | 1951 | History: Kleene described regular languages in 1951; Thompson built the notation into QED, popular use from 1968 |
| `c23` | beside `c99` under the C standards | 2024 | ISO/IEC 9899:2024, published 31 October 2024, started 2016 as C2x, supersedes C17; GCC full support |
| `steam-deck` | `steam` | 2022 | released February 2022, custom AMD APU, SteamOS, Proton for Windows games |
| `esbuild` | `webpack` (beside Vite) | 2020 | Wikipedia: Evan Wallace, written in Go, "10 to 100 times" faster claim; npm registry: 0.1.0 on 13 April 2020 |

Choices made:

- The scout's line that esbuild "started the wave of build tools written in compiled languages" is not in the sources opened; the summary keeps to what they say.
- C23 sits next to C99, not directly under `c-language`, so it joins the standards line. C11 and C17 are not in the tree.
- No creators for C23 and the Steam Deck (committee and Valve). Origin `USA` for the Steam Deck (Valve) and the regular expression (Kleene, American).

## Inbox

- Moved to `done/`: Regular expression (`2026-11-26-2.md`), Steam Deck (`2026-12-01.md`), C23 (`2026-12-03-3.md`), esbuild (from `2026-12-04-2.md`), and GPT-4 (`2026-12-02.md`), which is now on `main` and needed nothing.
- Still skipped, reasons unchanged: Minecraft, SimCity, Second Life, World of Warcraft (no online worlds lineage yet), MYCIN (no single year), MUD1 (year disputed), Nix (still on the unmerged `agents/lineage-curator-2026-11-30-2` and its fixer branches), HEVC (already `h265`).

## Checks

`tsc --noEmit` clean and `vitest run` 244 of 244 passing before each commit. All four Wikipedia titles resolve without redirects.

## For a human

- `esbuild` is credited to `Evan Wallace`, the same string as on `figma`. It is the same person as far as I know, but no source opened today says so.
- Three inbox files (`2026-11-23.md`, `2026-11-27.md`, `2026-11-27-2.md`) hold only games skipped for want of an online worlds lineage; the lineage architect could take that up.
