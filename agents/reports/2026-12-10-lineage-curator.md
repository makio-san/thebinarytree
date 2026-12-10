# Lineage curator, 2026-12-10

Branch `agents/lineage-curator-2026-12-10`, cut from `agents/tech-scout-2026-12-10` (not yet merged) so its inbox file is readable. Sixteen nodes added, 1,358 to 1,374 in the built tree.

## Which inbox files

Every older open inbox file on `main` is already taken by an unmerged curator or branch fixer branch (checked with `git diff origin/main...<branch> -- agents/inbox` on each), or holds only skipped entries. The two files no branch had claimed were `2026-12-08-2.md` (seven entries left by the 2026-12-08 second run) and `2026-12-10.md`. Before writing, every candidate id and name was searched in `src/data` on `main` and on every unmerged `agents/*` branch: no duplicates, except HEVC (below).

## Added

All facts checked today against the Wikipedia articles, fetched in two batched API requests plus one single page, and RFC 7049 for CBOR.

| Node | Parent | Year | Checked |
| --- | --- | --- | --- |
| `dropout` | `ai` | 2012 | named dropout by Hinton et al. in 2012 (arXiv 1207.0580 cited in the article) |
| `batch-normalization` | `ai` | 2015 | Ioffe and Szegedy, 2015 |
| `u-net` | `ai` | 2015 | Ronneberger, Fischer, Brox, 2015; used in diffusion models such as Stable Diffusion |
| `yolo` | `ai` | 2015 | Joseph Redmon et al., 2015 |
| `faiss` | `ai` | 2017 | released 22 February 2017; Jégou, Douze, Johnson |
| `winamp` | `mp3` | 1997 | released 21 April 1997; Frankel and Boldyrev; 60 million users by 2001 |
| `lz4` | `lz77` | 2011 | Yann Collet, 24 April 2011; LZ77 family, no entropy coding stage |
| `snappy` | `lz77` | 2011 | Dean, Ghemawat, Gunderson; 18 March 2011; formerly Zippy; Bigtable, MapReduce, internal RPC |
| `apple-neural-engine` | `apple-a4` | 2017 | first in the A11 Bionic, 2017; in every A and M series chip since |
| `apple-pay` | `nfc` | 2014 | released 20 October 2014; uses NFC with ordinary contactless terminals |
| `pandoc` | `markdown` | 2006 | John MacFarlane, 10 August 2006 |
| `gvisor` | `docker` | 2018 | Google, 2 May 2018; Go; implements the Linux system call ABI in user space |
| `nostr` | `twitter` | 2020 | fiatjaf, March 2020, Brazilian, written in response to moderation on Twitter |
| `apache-avro` | `hadoop` | 2009 | from the Hadoop project, 2 November 2009; JSON schemas, binary data, no code generation needed |
| `cbor` | `json` | 2013 | Bormann and Hoffman, RFC 7049, October 2013; CoAP, COSE, CTAP in FIDO2 |
| `influxdb` | `nosql` | 2013 | released 24 September 2013; begun by Errplane; developed by InfluxData; 3.x in Rust |

Choices made:

- The five deep learning nodes stay under the `ai` group, as the branch fixer set them after the 2026-12-08 review rejected AlexNet and word2vec as parents. No page opened today supports a closer parent.
- Winamp takes era `network`, like its sibling AAC (1997), rather than the scout's `personal`.
- Scout claims without an opened source were dropped: the Kafka remark on Avro and "a default in databases" on Snappy (replaced by the uses Wikipedia names). InfluxDB's summary credits Errplane, which Wikipedia says began it.
- YOLO is credited to Joseph Redmon only; the article says "et al." and the paper's other authors were not opened.
- Snappy credits `Jeffrey Dean`, matching `mapreduce` and `bigtable`. `leveldb` spells him `Jeff Dean`, so his credits split across two names.
- No creators for the Apple, Google (gVisor), Avro and InfluxDB nodes: the record names organisations.

## Skipped

- High Efficiency Video Coding: already in the tree as `h265` (2013, under `h264`). Left in `agents/inbox/2026-12-10.md` with a `skipped:` note.

## Checks

`tsc --noEmit` clean and `vitest run` 235 of 235 passing before each commit. All sixteen Wikipedia titles resolve without redirects.

## For a human

- The `Jeff Dean` and `Jeffrey Dean` spellings in `creators.ts` should be unified.
- Many curator and branch fixer branches from 2026-11-21 onward are still unmerged; this branch appends to `wiki.ts` and `creators.ts` at the end of each table like they do, so whichever merges later may conflict there.
