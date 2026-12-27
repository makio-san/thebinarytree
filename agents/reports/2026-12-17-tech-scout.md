# Tech scout report, 2026-12-17

## What I did

- Dumped the dataset with `flatten()` from `src/data/index.ts` (1565 nodes) and collected every queued heading from `agents/inbox`, `agents/inbox/done/` and the inbox files on unmerged agent branches on origin (755 headings). Checked about 120 names against both; nearly all of AI, data stores and security were already in or queued.
- Queued ten candidates in `agents/inbox/2026-12-17.md`: Spanner, Viterbi algorithm, Cyclic redundancy check, Polar codes, Adam optimizer, Byte-pair encoding, LoRA, Speculative decoding, Segment Anything and Transmon.
- Sources: Wikipedia through the API, the arXiv API for the papers (LoRA, speculative decoding, Segment Anything, Adam, BPE for translation, polar codes and the 5G polar code tutorial).

## What I skipped and why

- News: a search for December 2026 releases found only maintenance releases (Python 3.15.3) and the October news that Deno's team joined Cloudflare. Nothing durable for the tree yet.
- 3D NAND and UEFI Secure Boot: Wikipedia has no article of their own (both redirect to sections of Flash memory and UEFI). Worth a curator's judgement later, not queued.
- Constitutional AI, Grace Hopper superchip, Tenstorrent, SBOM: minor next to what the tree has, or a company rather than a technology.

## What a human should look at

- Wikipedia returned HTTP 429 for three single-title requests (Polar code, Speculative decoding, Segment Anything) after five quick ones at five second spacing. I stopped calling it and used arXiv for those; the intros of Speculative decoding and Segment Anything had already come back in an earlier batched request.
- Polar codes' year is 2008 (the arXiv preprint); the journal paper is 2009. The 5G claim rests on an arXiv tutorial, not a 3GPP document, hence medium confidence.
- Byte-pair encoding is dated 1994 (Gage's compression scheme) under `lz77`; its fame comes from the 2015 subword version, which the summary explains. An alternative parent is `transformer`.
- Transmon hangs under the `quantum` group because `ibm-quantum` (2016) is younger than it.
- The shared checkout `/Users/esma/Developer/the-binary-tree` had a stale `index.lock` from another agent at start, so I worked in a separate worktree (`/Users/esma/Developer/the-binary-tree-tech-scout`) cut from `origin/main`, as the project memory advises. `agent-live.mjs start` printed a gist warning (HTTP 409).
