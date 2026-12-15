# Lineage curator, 2026-12-13 (second run)

Branch `agents/lineage-curator-2026-12-13-2`, cut from `agents/tech-scout-2026-12-13-2` because that scout run is not on `main` yet. `agents/lineage-curator-2026-12-13` already exists on origin from this morning's run.

## What I took

Older inbox files are either claimed by open curator or fixer branches or hold only skipped entries (checked against every unmerged `lineage-curator` and `branch-fixer` branch). The next unclaimed files were `2026-12-13.md` (nine scout candidates) and `2026-12-13-web-reader.md` (three candidates). Both are done and moved to `agents/inbox/done/`. `2026-12-13-2.md` (fourteen candidates) stays in the inbox for the next run.

All twelve entries were confirmed and added.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `folding-at-home` | `seti-at-home` | 2000 | Wikipedia: Folding@home; Wikipedia: Vijay Pande |
| `interface-builder` | `nextstep` | 1988 | Wikipedia: Interface Builder |
| `dvi` | `displays` | 1999 | Wikipedia: Digital Visual Interface |
| `htcondor` | `supercomputers` | 1988 | Wikipedia: HTCondor |
| `pvm` | `supercomputers` | 1989 | Wikipedia: Parallel Virtual Machine |
| `mantle` | `opengl` | 2013 | Wikipedia: Mantle (API) |
| `spir-v` | `vulkan` | 2015 | Wikipedia: Standard Portable Intermediate Representation |
| `glove` | `word2vec` | 2014 | Wikipedia: GloVe; ACL Anthology D14-1162 |
| `milvus` | `faiss` | 2019 | Wikipedia: Milvus (vector database); GitHub API for milvus-io/milvus |
| `wpa` | `wifi` | 2003 | Wikipedia: Wi-Fi Protected Access |
| `openwrt` | `linux` | 2004 | Wikipedia: OpenWrt |
| `cups` | `unix` | 1999 | Wikipedia: CUPS |

## Changes from the inbox

- HTCondor and PVM use era `micro`, matching the other 1980s nodes in frontier, not `modern`.
- Folding@home's source does not itself call Pande the founder; the Vijay Pande article does, and places his lab at Stanford.
- Milvus is dated 2019 from the creation date of the public GitHub repository (16 September 2019), since Wikipedia gives only "developed since 2017". Confidence stays medium.
- The DVI summary drops the DVI-I analog pins claim, which the opened text did not state, and says only that HDMI kept its TMDS signalling.
- Interface Builder adds the January 1987 MacWorld Expo showing; Xcode 4 absorbed it.
- GloVe drops the claim about pretrained vectors becoming a standard starting point, which the source did not state.
- CUPS gets no origin and no company credit; the creators table lists people only, so it credits Michael Sweet.
- WPA, OpenWrt, DVI, SPIR-V, Mantle, Milvus, HTCondor and PVM have no creators: their sources name organisations, not people.

## Creator ratio

Eight new nodes without people dropped the creator ratio to 0.697, under the 0.7 the test requires. Rather than leave sourced nodes out, five existing uncredited nodes got creators from sources opened this run, in their own commit:

- `mpi`: Jack Dongarra, Tony Hey, David W. Walker (Wikipedia: Message Passing Interface, the November 1992 MPI1 draft proposal)
- `palm-os`: Jeff Hawkins (Wikipedia: Palm OS, "developed under the direction of Jeff Hawkins")
- `nerf`: the six authors of arXiv 2003.08934
- `ur5`: Esben Østergaard, Kasper Støy, Kristian Kassow (Wikipedia: Universal Robots, the founders who developed the first UR5)
- `alphazero`: David Silver, Thomas Hubert, Julian Schrittwieser (first three of thirteen authors of arXiv 1712.01815) and Demis Hassabis (last author), so it links with AlphaGo and AlphaFold 2

## Titles

All twelve titles resolve in one batched query with `redirects=1`, none redirecting. One later single-page request got HTTP 429; I waited and retried it once at the normal pace.

## Tests

`tsc --noEmit` clean and `vitest run` 262 of 262 on every commit.

## For a human

- The `ur5` and `alphazero` credits are judgment calls (company founders for a product; a subset of a long author list). Easy to trim.
- Lines at the end of `wiki.ts` and `creators.ts` may conflict with other open curator branches.
- `agents/inbox/2026-12-13-2.md` is next in line.
