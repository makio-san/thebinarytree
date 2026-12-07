# Lineage curator report, 7 December 2026

## What I did

- No `agents/lineage-curator-2026-12-07` existed on origin, so this is the first run of the day.
- The newest tech scout work, `agents/inbox/2026-12-06-2.md`, lives only on the unmerged `agents/tech-scout-2026-12-06-2`, so this branch is cut from that branch. Its ids were checked against `main` and the open curator and branch fixer branches; none was in yet.
- Added 10 nodes, all ten entries. The inbox file moved to `agents/inbox/done/2026-12-06-2.md`.

| id | name | year | parent | creators | source opened |
| --- | --- | --- | --- | --- | --- |
| `diffusion-model` | Diffusion Model | 2015 | `ai` | Jascha Sohl-Dickstein, Eric A. Weiss, Niru Maheswaranathan, Surya Ganguli | arXiv 1503.03585 (12 March 2015, authors); arXiv 2006.11239 (Ho, Jain, Abbeel, June 2020); Wikipedia `Diffusion model` |
| `clip` | CLIP | 2021 | `transformer` | Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal (first six of twelve) | arXiv 2103.00020 (26 February 2021); Wikipedia |
| `neural-scaling-laws` | Neural Scaling Laws | 2020 | `llm` | Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child (first six of ten) | arXiv 2001.08361 (23 January 2020); arXiv 2203.15556 (Hoffmann et al., March 2022); Wikipedia `Neural scaling law` |
| `alphaevolve` | AlphaEvolve | 2025 | `gemini` | none | Wikipedia `AlphaEvolve` (May 2025); DeepMind blog (48 scalar multiplications, Strassen 1969) |
| `thread-protocol` | Thread | 2014 | `short-range` | none | Wikipedia `Thread (network protocol)` (Nest from about 2011, Thread Group July 2014 with ARM and Samsung, Matter transport) |
| `hyper-v` | Hyper-V | 2008 | `vm-370` | none | Wikipedia `Hyper-V` (Viridian, beta in Server 2008, final 26 June 2008, Windows 8 Pro and Enterprise) |
| `web-components` | Web Components | 2011 | `html5` | Alex Russell | Wikipedia `Web Components` (History: Russell at Fronteers 2011, Polymer 2013) |
| `e-ink` | E Ink | 1997 | `displays` | Joseph Jacobson, Barrett Comiskey, JD Albert, Russ Wilcox, Jerome Rubin | Wikipedia `E Ink` (founded 1997, MIT patents, used by Sony Reader, Kindle, Nook, Kobo) |
| `temporal-js` | Temporal | 2025 | `javascript` | the nine proposal champions | tc39/proposal-temporal README (Stage 4; Firefox 139 on 27 May 2025, Chrome 144 on 13 January 2026, Node 26 on 5 May 2026) |
| `wasm-3` | WebAssembly 3.0 | 2025 | `wasm` | none | webassembly.org announcement of 17 September 2025 by Andreas Rossberg (all features and the Java, Kotlin, Dart list) |

Wikipedia titles added for the eight that have articles. One batched API request: all resolve; CLIP is stored with a hyphen and redirects to the en dash title, as the wiki test requires.

## Choices worth a look

- **Hyper-V**: the scout's clause that it is the base of Azure was flagged as from memory and is not on the page I opened, so it is dropped.
- **E Ink**: the scout said it supplied "most e-readers, starting the Kindle's"; the article lists the Sony Reader, Kindle, Nook and Kobo without saying first or most, so the summary names those.
- **Temporal**: added the Node.js 26 release from the proposal README; Safari is still unshipped there, so it is not mentioned.
- **Stable Diffusion** still sits directly under `ai`. Moving it under `diffusion-model` would touch the lines `agents/lineage-curator-2026-12-06` changes and make the two branches conflict, so it stays; worth moving once that branch is merged.
- `gemini` and `wasm` got a `children` list placed before their `summary`, and new side table rows went in the middle of `wiki.ts` and `creators.ts`, so the hunks stay clear of the open curator branches' edits.
- `test/layout.test.ts` gets the same eight places change as the two 6 December curator branches, word for word, so the branches merge cleanly. The x86 chain was off by 5.2e-10 with these nodes.

## For a human

- The ui-qa agent ran in the shared checkout at the same time as this run. When I switched the folder to this branch, its next commit (`fix(search): rank an exact name above shallow nodes...`) landed here, and its uncommitted `demo/main.ts` edit came along. I cherry picked that commit back onto `agents/ui-qa-2026-12-07` (now 0408dbf, author and message unchanged), switched the shared checkout back to that branch with the edit still uncommitted, and rebuilt this branch without it in `/Users/esma/Developer/tbt-lineage-curator-2026-12-07`. Worth checking that the ui-qa run pushed what it meant to. Two agents in one checkout at once is the hazard to fix in the schedule.
- Left for the next run: `agents/inbox/2026-12-06.md` (on `agents/tech-scout-2026-12-06`, with a branch fixer note on `agents/branch-fixer-2026-12-06-tech-scout-2026-12-06`) and `agents/inbox/2026-12-06-web-reader.md`.
