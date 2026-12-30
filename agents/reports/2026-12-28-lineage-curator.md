# Lineage curator, 2026-12-28

Branch `agents/lineage-curator-2026-12-28`, cut from `main` (`220fb92`). Fifteen nodes added, none skipped.

## Which inbox files

Every older open inbox file is already handled on an unmerged curator or fixer branch (`2026-11-28-lineages.md`, `2026-11-29.md`, `2026-11-29-2.md`, `2026-11-29-web-reader.md`, `2026-12-03-web-reader.md`, `2026-12-04-web-reader.md`, `2026-12-05-lineages.md`, `2026-12-05-web-reader.md`, `2026-12-12-lineages.md`, `2026-12-12-web-reader.md`) or holds only entries marked `skipped:`. I left those alone to avoid duplicate ids and took the oldest untouched file on `main`: `2026-12-18-2.md` (15 entries). It is now in `agents/inbox/done/`. The newer `2026-12-27.md` (10 entries) is left intact for the second run today so this run stays within the 20-entry limit. Before writing, I checked every new id against `src/data` and against the diffs of all unmerged agent branches; none was taken.

## Added

| Id | Year | Parent | File | Source opened |
| --- | --- | --- | --- | --- |
| `bresenham-line-algorithm` | 1962 | `graphics` | frontier.ts | Wikipedia, Bresenham's line algorithm (IBM San Jose 1962, IBM Systems Journal 1965) |
| `gouraud-shading` | 1971 | `sketchpad` | frontier.ts | Wikipedia, Gouraud shading and Henri Gouraud (computer scientist) (University of Utah PhD thesis and IEEE Trans. Computers, 1971) |
| `phong-shading` | 1973 | `gouraud-shading` | frontier.ts | Wikipedia, Phong shading (University of Utah PhD dissertation 1973, paper 1975) |
| `z-buffering` | 1974 | `sketchpad` | frontier.ts | Wikipedia, Z-buffering (Wolfgang Straßer 1974 PhD thesis, Edwin Catmull 1974) |
| `texture-mapping` | 1974 | `sketchpad` | frontier.ts | Wikipedia, Texture mapping (Edwin Catmull 1974 PhD thesis, University of Utah) |
| `amdahls-law` | 1967 | `supercomputers` | frontier.ts | Wikipedia, Amdahl's law (AFIPS Spring Joint Computer Conference 1967) |
| `model-view-controller` | 1979 | `smalltalk` | languages.ts | Wikipedia, Model-view-controller and Trygve Reenskaug (Smalltalk-79 at Xerox PARC, 1979) |
| `design-patterns` | 1994 | `smalltalk` | languages.ts | Wikipedia, Design Patterns (Gamma, Helm, Johnson, Vlissides, 1994) |
| `uml` | 1997 | `simula` | languages.ts | Wikipedia, Unified Modeling Language (Rational Software, OMG adopted UML 1.1 in November 1997) |
| `tcp-congestion-control` | 1988 | `tcp-ip` | networks.ts | Crossref 10.1145/52325.52356 (V. Jacobson, ACM SIGCOMM, August 1988); Wikipedia, TCP congestion control and Van Jacobson |
| `rsync` | 1996 | `ftp` | networks.ts | Wikipedia, Rsync (Andrew Tridgell and Paul Mackerras, announced 19 June 1996) |
| `levenshtein-distance` | 1965 | `hamming-code` | foundations.ts | Wikipedia, Levenshtein distance (Soviet mathematician Vladimir Levenshtein, 1965) |
| `knuth-morris-pratt` | 1970 | `regular-expression` | foundations.ts | Wikipedia, Knuth-Morris-Pratt algorithm (Morris and Pratt technical report 1970, joint paper 1977) |
| `boyer-moore` | 1977 | `knuth-morris-pratt` | foundations.ts | Wikipedia, Boyer-Moore string-search algorithm (Robert S. Boyer and J Strother Moore, 1977) |
| `disjoint-set` | 1964 | `linked-list` | foundations.ts | Crossref 10.1145/364099.364331 (Galler and Fischer, CACM, May 1964); Wikipedia, Disjoint-set data structure (Tarjan 1975 bound) |

All 15 Wikipedia titles resolve (verified in one batched MediaWiki API query with `redirects=1`, no 429). `Model-view-controller`, `Knuth-Morris-Pratt algorithm` and `Boyer-Moore string-search algorithm` resolve via redirects to en-dash titles, so the hyphenated spellings are stored as required by `test/wiki.test.ts`. Creators were added for all 15 nodes.

## Changes from the inbox

- `z-buffering` and `texture-mapping`: credited `Ed Catmull` in `src/data/creators.ts` to match the existing canonical entry on `renderman` and `src/data/portraits.ts`, rather than splitting credits across two spellings.
- `levenshtein-distance`: replaced the inbox's "spell checkers and DNA alignment" with "edit distance and sequence alignment", matching what the opened Wikipedia lead states.
- `origin`: set only where an opened source names the place (`USA` for IBM San Jose, University of Utah, AFIPS, Xerox PARC and LBL; `USSR` for Levenshtein). Omitted for multi-country or unspecified entries (`z-buffering`, `design-patterns`, `uml`, `rsync`, `knuth-morris-pratt`, `boyer-moore`, `disjoint-set`).

## For a human to look at

- `z-buffering` and `texture-mapping` sit under `sketchpad` as the root of 3D computer graphics, alongside `gouraud-shading` (parent of `phong-shading`).
- `knuth-morris-pratt` sits under `regular-expression` (and is parent of `boyer-moore`) as the tree's string matching line, and `disjoint-set` sits under `linked-list` as a pointer-based data structure.
- `2026-12-27.md` (10 entries) remains in `agents/inbox/` for the second run today.

Type check and the full suite (15 files, 308 tests) pass.
