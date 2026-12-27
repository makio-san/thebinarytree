# Lineage architect report, 2026-12-12

## What I did

Counted the tree's top level branches (twenty) and searched every branch file for areas the scout and curator have not covered. Earlier proposals were Geographic Information Systems (2026-11-28 and 2026-12-05 files) and Accessibility Technology, so neither was repeated.

Candidates from the agent file that are already largely in the tree, so I skipped them: spreadsheets and office software (`visicalc`, `lotus-1-2-3`, `microsoft-excel`, `libreoffice`), search engines (`search-engines`, `archie`, `altavista`, `google-search`), cloud computing (`virtualization-cloud`, `ec2`, `amazon-s3`, `azure`), scientific computing (`fortran`, `blas`, `lapack`, `matlab`, `numpy`, `project-jupyter`), graphics (`sketchpad`, `opengl`, `shader`, `renderman`), typography (`postscript`, `truetype`, `tex`, `unicode`) and storage media (peripherals).

Proposed one lineage: **Bioinformatics**, with three groups and twelve nodes (15 entries) in `agents/inbox/2026-12-12-lineages.md`. No proposed id exists in the dataset today. Sources: twelve Wikipedia articles fetched in two batched API requests plus one redirect check, five seconds apart, no 429s.

## Skipped and why

- Clustal (1988, Des Higgins), UniProt (2002), the EMBL Data Library (1982), BioPerl (1995) and Bioconductor (2001) were all confirmed in sources but left out to keep the first set within fifteen entries. They are good second wave nodes: Clustal under `bio-alignment`, UniProt under `swiss-prot`, Bioconductor under `bio-genomics` with a note pointing at `r-language`.
- CASP (1994) was left out because it belongs as much with `alphafold-2` as here; a curator can decide where it hangs.
- Computer aided design and digital fabrication (Pronto, CATIA, stereolithography, RepRap) is also missing from the tree apart from `autocad` and `cnc`, and would be a good candidate for a later run.

## What a human should look at

- BLOSUM's year (1992) comes from the article's description of the original code archive and its cited PNAS paper, not from its lead sentence, so it is marked medium confidence.
- BLOSUM is placed under PAM as its successor in role, not because it was derived from PAM data; the entry's note says so.
- Needleman-Wunsch and Smith-Waterman have en dashes in their real Wikipedia titles. The hyphen forms redirect, and the inbox stores the hyphen forms to satisfy the dash test.
