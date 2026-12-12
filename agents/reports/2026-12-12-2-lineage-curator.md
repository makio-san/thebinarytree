# Lineage curator, 2026-12-12 (second run)

Branch `agents/lineage-curator-2026-12-12-2`, cut from `agents/tech-scout-2026-12-12-2` because that scout run is not on `main` yet. The first run today already has `agents/lineage-curator-2026-12-12`.

## What I took

Every older inbox file on `main` is either claimed by an open curator or fixer branch or holds only skipped entries. Three files were unclaimed: `2026-12-12-web-reader.md`, `2026-12-12-lineages.md` (reached `main` at 14:30, after the first run) and `2026-12-12-2.md`. I took the first two, 18 entries, which is about one run's worth. `2026-12-12-2.md` (fifteen scout candidates) stays in the inbox for the next run.

All 18 entries were confirmed and added. 18 nodes: one new top level branch, three group headings and fourteen dated nodes.

## Bioinformatics, a new top level lineage

The lineage needed at least six confirmed nodes; all twelve were confirmed.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `bioinformatics` | root | group | Wikipedia: Bioinformatics |
| `bio-databases` | `bioinformatics` | group | Wikipedia: Bioinformatics |
| `dayhoff-atlas` | `bio-databases` | 1965 | Wikipedia: Margaret Oakley Dayhoff, UniProt |
| `pam-matrix` | `dayhoff-atlas` | 1978 | Wikipedia: Point accepted mutation |
| `blosum` | `pam-matrix` | 1992 | Wikipedia: BLOSUM; PubMed 1438297 (Henikoff and Henikoff, PNAS, 15 Nov 1992) |
| `protein-data-bank` | `bio-databases` | 1971 | Wikipedia: Protein Data Bank |
| `genbank` | `bio-databases` | 1982 | Wikipedia: GenBank |
| `swiss-prot` | `bio-databases` | 1986 | Wikipedia: UniProt |
| `bio-alignment` | `bioinformatics` | group | Wikipedia: Needleman-Wunsch algorithm |
| `needleman-wunsch` | `bio-alignment` | 1970 | Wikipedia: Needleman-Wunsch algorithm |
| `smith-waterman` | `needleman-wunsch` | 1981 | Wikipedia: Smith-Waterman algorithm |
| `fasta` | `smith-waterman` | 1985 | Wikipedia: FASTA |
| `blast` | `fasta` | 1990 | Wikipedia: BLAST (biotechnology) |
| `bio-genomics` | `bioinformatics` | group | Wikipedia: Human Genome Project |
| `human-genome-project` | `bio-genomics` | 1990 | Wikipedia: Human Genome Project |
| `ensembl` | `human-genome-project` | 1999 | Wikipedia: Ensembl genome database project |

The branch is `src/data/branches/bioinformatics.ts`, listed in `src/data/index.ts` after robotics and before frontier (where AlphaFold sits). The root fact now says twenty-one lineages, and the README sentence and list say the same.

## From the web reader

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `macintosh-plus` | `macintosh` | 1986 | Wikipedia: Macintosh Plus |
| `uclinux` | `linux` | 1998 | Wikipedia: μClinux |

## Changes from the inbox

- The PAM year was in the inbox as 1978 with only the Dayhoff article behind it; confirmed in the PAM article, which also gives the 1572 mutations in 71 families now in the summary.
- BLOSUM's 1992 is confirmed from the paper's PubMed record, since the Wikipedia lead gives no year.
- GenBank: dropped the April 2026 base count, which will date, for "tens of trillions"; added the 1979 Los Alamos start and the move to the NCBI.
- Macintosh Plus: no creator. The inbox said "Apple", but `creators.ts` names people first and organisations only for joint ventures, and the article names no individuals.
- μClinux: no origin, because the article does not say where Dionne and Albanowski worked.
- Origins are set only where an article names the place: Dayhoff (Georgetown, USA), GenBank (Los Alamos), Swiss-Prot (Swiss Institute of Bioinformatics), BLAST (NIH), Ensembl (EBI at Hinxton, England).
- The three group headings carry no Wikipedia title. They name shelves; the article the inbox gave them is already on the branch root or on `human-genome-project`.

## Titles and creators

All fifteen titles resolve, in one batched query with `redirects=1`: `UClinux`, `Needleman-Wunsch algorithm` and `Smith-Waterman algorithm` redirect to their dash or μ forms, as the wiki test expects. Creators were added for every dated node except `human-genome-project`, `ensembl` and `macintosh-plus`, whose sources name no small group of people.

## Tests

`tsc --noEmit` clean, `vitest run` 253 of 253, and both `vite build` and the demo build succeed, after each commit. The creator ratio on this branch is 945 of 1348 non-group nodes, 70.10 percent.

The Mac Plus and μClinux commit comes after the bioinformatics commit on purpose: on its own, on top of the scout branch, the uncredited Mac Plus put the creator ratio at 69.99 percent and failed `credits most of what is not a group heading`. The bioinformatics commit raises the ratio first.

## For a human

- Three open branches now each add a twenty-first lineage: GIS (`branch-fixer-2026-12-11-lineage-curator-2026-12-05-2`), the 2026-11-28 lineage (`branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`) and this one. Each changes the same lines in `src/data/index.ts` and `README.md`, so whichever merges second conflicts there and the count wording needs fixing by hand (twenty-two, twenty-three).
- The creator ratio is still at the line. Uncredited hardware nodes keep tripping it.
- `agents/inbox/2026-12-12-2.md` is untouched and is next in line.
