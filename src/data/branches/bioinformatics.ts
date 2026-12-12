import { group, item } from '../build'

/**
 * Computing applied to the sequences and structures of living things: the
 * shared databases, the alignment programs that search them, and the genome
 * projects that filled them. It belongs in a history of computing because each
 * step here was a new algorithm or a new database before it was a biology
 * result, and the line runs straight into protein structure prediction.
 */
export const bioinformatics = group(
  'bioinformatics',
  'Bioinformatics',
  'integrated',
  'Computers that store, compare and search the sequences and structures of life, from a printed atlas of 65 proteins in 1965 to the shared databases and search programs every biology lab now uses.',
  [
    group(
      'bio-databases',
      'Sequence and Structure Databases',
      'integrated',
      'The shared collections of protein and DNA sequences and molecular structures that every other tool in this lineage searches.',
      [
        item(
          'dayhoff-atlas',
          'Atlas of Protein Sequence and Structure',
          1965,
          'integrated',
          'concept',
          'Margaret Dayhoff’s book of every protein sequence then known, all 65 of them, organised by gene family. It became the template for later sequence databases, and her one letter amino acid code was made to keep punched card files small.',
          {
            origin: 'USA',
            children: [
              item(
                'pam-matrix',
                'PAM Matrix',
                1978,
                'micro',
                'concept',
                'Dayhoff’s point accepted mutation matrices score how likely one amino acid is to replace another. They were built from 1572 observed changes in 71 families of closely related proteins, and were among the first substitution matrices for scoring alignments.',
                {
                  origin: 'USA',
                  children: [
                    item(
                      'blosum',
                      'BLOSUM',
                      1992,
                      'micro',
                      'concept',
                      'Steven and Jorja Henikoff counted their substitution matrices from conserved blocks of real protein alignments instead of extrapolating from close relatives as PAM does. They work better on distant proteins, and BLOSUM62 is the default matrix for protein BLAST.',
                      { origin: 'USA' },
                    ),
                  ],
                },
              ),
            ],
          },
        ),
        item(
          'protein-data-bank',
          'Protein Data Bank',
          1971,
          'micro',
          'concept',
          'The archive of three dimensional structures of proteins and nucleic acids, announced in October 1971 by Brookhaven National Laboratory and the Cambridge Crystallographic Data Centre. Edgar Meyer wrote its storage software with Walter Hamilton’s sponsorship. Its data is free under CC0.',
        ),
        item(
          'genbank',
          'GenBank',
          1982,
          'micro',
          'concept',
          'The open nucleotide sequence database Walter Goad set up at Los Alamos in 1982, out of a sequence collection he had started in 1979. Responsibility moved to the NCBI in the late 1980s and early 1990s, and it now holds tens of trillions of bases.',
          { origin: 'USA' },
        ),
        item(
          'swiss-prot',
          'Swiss-Prot',
          1986,
          'micro',
          'concept',
          'A hand curated protein sequence database that Amos Bairoch started in 1986 during his PhD, with a description of each protein’s function and structure. In 2002 it joined the EBI and PIR in the UniProt consortium.',
          { origin: 'Switzerland' },
        ),
      ],
    ),
    group(
      'bio-alignment',
      'Sequence Alignment',
      'integrated',
      'Programs that line up two sequences to find what they share, from exact dynamic programming to fast heuristic search of whole databases.',
      [
        item(
          'needleman-wunsch',
          'Needleman-Wunsch Algorithm',
          1970,
          'integrated',
          'concept',
          'One of the first uses of dynamic programming to compare biological sequences. It finds the best global alignment of two proteins or DNA strands, end to end, and is still used when the whole alignment matters.',
          {
            children: [
              item(
                'smith-waterman',
                'Smith-Waterman Algorithm',
                1981,
                'micro',
                'concept',
                'A variation of Needleman-Wunsch that finds the most similar stretch of two sequences rather than aligning them whole. It is guaranteed optimal and too slow to search large databases, which is why faster heuristics followed.',
                {
                  children: [
                    item(
                      'fasta',
                      'FASTA',
                      1985,
                      'micro',
                      'concept',
                      'David Lipman and William Pearson’s search package looks for short word matches first and runs a banded Smith-Waterman alignment only on the promising ones. The 1987 version added DNA searches. Its plain text file format is now the usual way to write a sequence down.',
                      {
                        children: [
                          item(
                            'blast',
                            'BLAST',
                            1990,
                            'micro',
                            'concept',
                            'The basic local alignment search tool, designed at the NIH, builds upon FASTA but keeps only high scoring word matches. It is over 50 times faster than Smith-Waterman, and its 1990 paper was the most cited of the decade.',
                            { origin: 'USA' },
                          ),
                        ],
                      },
                    ),
                  ],
                },
              ),
            ],
          },
        ),
      ],
    ),
    group(
      'bio-genomics',
      'Genomes',
      'micro',
      'Whole genomes sequenced, assembled and annotated by software, and the browsers that make them readable.',
      [
        item(
          'human-genome-project',
          'Human Genome Project',
          1990,
          'micro',
          'concept',
          'The international project to sequence and map all human genes, planned from 1984 and launched in 1990. It was declared complete on 14 April 2003 with about 92 percent of the genome; the first gapless sequence followed in 2022 and the full Y chromosome in 2023.',
          {
            children: [
              item(
                'ensembl',
                'Ensembl',
                1999,
                'modern',
                'concept',
                'A genome browser at the European Bioinformatics Institute, launched in 1999 as the Human Genome Project neared completion, to annotate the genome automatically and give the result away. It now covers other vertebrates and model organisms too.',
                { origin: 'England' },
              ),
            ],
          },
        ),
      ],
    ),
  ],
)
