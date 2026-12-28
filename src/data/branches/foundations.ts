import type { ComputerDatum } from '../types'

/**
 * Mechanical calculation and the theory that turned it into computing.
 *
 * Two sub-branches, because they really are two lineages: one of gears and
 * punched cards that gets steadily better at arithmetic, and one of pure
 * argument that works out what a machine could compute at all. They only meet
 * around 1945.
 */
export const foundations: ComputerDatum = {
  id: 'foundations',
  name: 'Mechanics and Theory',
  era: 'mechanical',
  kind: 'group',
  summary:
    'Machines that calculate with gears and punched cards, and the mathematics that describes what such a machine could compute. Two lineages that only meet around 1945.',
  children: [
    {
      id: 'mechanical-calculators',
      name: 'Mechanical Calculators',
      era: 'mechanical',
      kind: 'group',
      summary: 'Hand cranked arithmetic, built out of gears.',
      children: [
        {
          id: 'abacus',
          name: 'Abacus',
          year: -2700,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Mesopotamia',
          summary:
            'The first widespread calculating aid, holding place value in the position of its beads. Representing a number by position starts here.',
          facts: ['Encodes place value physically', 'In continuous use for millennia'],
        },
        {
          id: 'antikythera',
          name: 'Antikythera Mechanism',
          year: -100,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Ancient Greece',
          summary:
            'A bronze gear train that predicted solar and lunar positions and eclipses. The oldest known analogue computer.',
          facts: ['Around thirty bronze gears', 'Recovered from a shipwreck in 1901'],
        },
        {
          id: 'napiers-bones',
          name: "Napier's Bones",
          year: 1617,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Scotland',
          summary:
            'John Napier reduced multiplication to addition with a set of numbered rods. Logarithms made tangible.',
        },
        {
          id: 'slide-rule',
          name: 'Slide Rule',
          year: 1622,
          era: 'mechanical',
          kind: 'machine',
          origin: 'England',
          summary:
            'Sliding logarithmic scales multiply and divide. The standard engineering tool for 350 years, still aboard the Apollo missions.',
        },
        {
          id: 'schickard',
          name: 'Schickard Calculating Clock',
          year: 1623,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Germany',
          summary:
            'Wilhelm Schickard described a calculating clock to Kepler that paired an adding mechanism with rotating Napier rods to help with all four operations. The copy being built for Kepler burned before it was finished.',
        },
        {
          id: 'pascaline',
          name: 'Pascaline',
          year: 1642,
          era: 'mechanical',
          kind: 'machine',
          origin: 'France',
          summary:
            'Blaise Pascal began it at eighteen for his father’s tax work and showed it publicly in 1645. The first calculator whose gearing could propagate a chain of carries.',
          facts: ['Around twenty were built', 'Addition and subtraction'],
        },
        {
          id: 'stepped-reckoner',
          name: 'Leibniz Stepped Reckoner',
          year: 1673,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Germany',
          summary:
            'Leibniz moved multiplication and division into gearing with his stepped drum. The same Leibniz also wrote up the binary number system.',
          facts: ['The stepped drum stayed in use for 300 years', 'Binary described in 1703'],
        },
        {
          id: 'arithmometer',
          name: 'Arithmomètre',
          year: 1851,
          era: 'mechanical',
          kind: 'machine',
          origin: 'France',
          summary:
            'Thomas de Colmar patented it in 1820 and put it into series production in 1851, the first calculator to get there. Office arithmetic left the human for the first time.',
        },
        {
          id: 'odhner',
          name: 'Odhner Arithmometer',
          year: 1890,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Russia / Sweden',
          summary:
            'Willgodt Odhner invented it in Saint Petersburg in 1873 and began production in 1890. Small and durable, built around a variable toothed wheel. The backbone of accounting offices until mid century.',
        },
        {
          id: 'curta',
          name: 'Curta',
          year: 1948,
          era: 'mechanical',
          kind: 'machine',
          origin: 'Liechtenstein',
          summary:
            'Curt Herzstark finished the design while imprisoned at Buchenwald. A precision mechanical calculator that fits in a palm.',
          facts: ['Used for navigation maths in rally racing'],
        },
      ],
    },
    {
      id: 'punched-cards',
      name: 'The Punched Card Line',
      era: 'mechanical',
      kind: 'group',
      summary: 'Storing a program, and then data, as holes in card stock.',
      children: [
        {
          id: 'jacquard-loom',
          name: 'Jacquard Loom',
          year: 1804,
          era: 'mechanical',
          kind: 'machine',
          origin: 'France',
          summary:
            'A chain of punched cards decides the weave. The idea of a machine reading its behaviour from a replaceable record starts here.',
          facts: ['A direct influence on Babbage and Hollerith'],
        },
        {
          id: 'hollerith',
          name: 'Hollerith Tabulator',
          year: 1890,
          era: 'mechanical',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Cut the US census from years to months. The first successful data processing machine to read cards by electrical contact.',
          children: [
            {
              id: 'ctr',
              name: 'CTR',
              year: 1911,
              era: 'mechanical',
              kind: 'group',
              origin: 'USA',
              summary: 'The merger that absorbed Hollerith’s company.',
              children: [
                {
                  id: 'ibm-company',
                  name: 'IBM',
                  year: 1924,
                  era: 'mechanical',
                  kind: 'group',
                  origin: 'USA',
                  summary:
                    'CTR renamed itself International Business Machines. The centre of gravity of the industry for the next fifty years.',
                },
              ],
            },
          ],
        },
        {
          id: 'powers-samas',
          name: 'Powers-Samas',
          year: 1915,
          era: 'mechanical',
          kind: 'machine',
          origin: 'England',
          summary:
            'IBM’s most serious European rival in punched card work. Read cards mechanically rather than electrically.',
        },
      ],
    },
    {
      id: 'babbage-line',
      name: 'The Babbage Line',
      era: 'mechanical',
      kind: 'group',
      summary: 'The first complete design for a programmable general purpose machine.',
      children: [
        {
          id: 'difference-engine',
          name: 'Difference Engine',
          year: 1822,
          era: 'mechanical',
          kind: 'machine',
          origin: 'England',
          summary:
            'Charles Babbage designed a machine to tabulate polynomials by finite differences. Government funding stopped before it was finished.',
          facts: ['A working example was built from the drawings in London in 1991'],
          children: [
            {
              id: 'scheutz-engine',
              name: 'Scheutz Difference Engine',
              year: 1853,
              era: 'mechanical',
              kind: 'machine',
              origin: 'Sweden',
              summary:
                'A father and son turned Babbage’s idea into a machine that actually ran, sold, and printed tables.',
            },
          ],
        },
        {
          id: 'analytical-engine',
          name: 'Analytical Engine',
          year: 1837,
          era: 'mechanical',
          kind: 'machine',
          origin: 'England',
          summary:
            'A complete computer design: arithmetic unit, memory, conditional branching, and a punched card program. Never built.',
          facts: ['Separate mill and store', 'Conditional branching and loops'],
          children: [
            {
              id: 'lovelace-notes',
              name: 'Lovelace Notes',
              year: 1843,
              era: 'theory',
              kind: 'concept',
              origin: 'England',
              summary:
                'Ada Lovelace appended notes to her translation on the Analytical Engine, giving a sequence of operations for Bernoulli numbers and arguing the machine could work on symbols, not only numbers.',
              facts: ['The first published algorithm in detail'],
            },
          ],
        },
      ],
    },
    {
      id: 'analog-computing',
      name: 'Analogue Computing',
      era: 'mechanical',
      kind: 'group',
      summary: 'Computing on a continuous physical quantity rather than on digits.',
      children: [
        {
          id: 'tide-predictor',
          name: 'Tide Predicting Machine',
          year: 1872,
          era: 'mechanical',
          kind: 'machine',
          origin: 'England',
          summary:
            'Lord Kelvin’s machine plotted the tide curve mechanically as a sum of harmonic components.',
        },
        {
          id: 'differential-analyser',
          name: 'Differential Analyser',
          year: 1931,
          era: 'mechanical',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Vannevar Bush built it at MIT to solve differential equations with wheel and disc integrators. It produced ballistics tables during the Second World War.',
        },
        {
          id: 'norden-bombsight',
          name: 'Norden Bombsight',
          year: 1931,
          era: 'mechanical',
          kind: 'machine',
          origin: 'USA',
          summary:
            'A special purpose analogue computer working on speed, wind, and altitude entirely in gearing.',
        },
      ],
    },
    {
      id: 'theory',
      name: 'Theoretical Foundations',
      era: 'theory',
      kind: 'group',
      summary: 'The work that defined what computation is, and where it stops.',
      children: [
        {
          id: 'boolean-algebra',
          name: 'Boolean Algebra',
          year: 1847,
          era: 'theory',
          kind: 'concept',
          origin: 'England',
          summary:
            'George Boole turned logic into algebra. Ninety years later that algebra became the language of circuit design.',
        },
        {
          id: 'hilbert-program',
          name: "Hilbert's Program",
          year: 1928,
          era: 'theory',
          kind: 'concept',
          origin: 'Germany',
          summary:
            'The question of whether all of mathematics could be decided mechanically. Chasing the answer produced computability theory.',
          children: [
            {
              id: 'godel-incompleteness',
              name: 'Gödel Incompleteness Theorems',
              year: 1931,
              era: 'theory',
              kind: 'concept',
              origin: 'Austria',
              summary:
                'Showed that any sufficiently strong consistent system contains true statements it cannot prove.',
            },
            {
              id: 'lambda-calculus',
              name: 'Lambda Calculus',
              year: 1936,
              era: 'theory',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Alonzo Church’s model of computation, built from function abstraction and application. The root of functional programming.',
              children: [
                {
                  id: 'hindley-milner',
                  name: 'Hindley-Milner Type System',
                  year: 1969,
                  era: 'theory',
                  kind: 'concept',
                  summary:
                    'A type system that infers the most general type of a program with no annotations. Hindley described it in 1969, Milner found it again with Algorithm W in 1978, and Damas proved the algorithm complete in 1982. It was first built into ML.',
                },
              ],
            },
            {
              id: 'turing-machine',
              name: 'Turing Machine',
              year: 1936,
              era: 'theory',
              kind: 'concept',
              origin: 'England',
              summary:
                'Alan Turing defined computability with a tape, a head, and a finite state table. The same paper showed the halting problem is undecidable.',
              facts: ['A universal machine: the program is data too', 'The halting problem is undecidable'],
              children: [
                {
                  id: 'church-turing',
                  name: 'Church-Turing Thesis',
                  year: 1936,
                  era: 'theory',
                  kind: 'concept',
                  summary:
                    'The observation that independently invented definitions of computation all describe the same class. What the word "computable" came to mean.',
                },
              ],
            },
          ],
        },
        {
          id: 'shannon-thesis',
          name: "Shannon's Master's Thesis",
          year: 1937,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Claude Shannon showed that relay switching circuits can be designed with Boolean algebra. Digital circuit design starts with this thesis.',
        },
        {
          id: 'information-theory',
          name: 'Information Theory',
          year: 1948,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Shannon measured information in bits and defined channel capacity and the limit for error free transmission over noise.',
          facts: ['The word "bit" entered common use with this paper'],
          children: [
            {
              id: 'hamming-code',
              name: 'Hamming Code',
              year: 1950,
              era: 'theory',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Richard Hamming wanted punched card readers to fix their own errors. His codes correct any single flipped bit, and Hamming(7,4) does it with three parity bits for every four of data.',
              children: [
                {
                  id: 'reed-solomon',
                  name: 'Reed-Solomon Codes',
                  year: 1960,
                  era: 'theory',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Irving Reed and Gustave Solomon built codes on symbols rather than single bits, so a whole burst of damage can be repaired. They sit inside CDs, DVDs, Blu-ray, QR codes, DSL and RAID 6.',
                },
                {
                  id: 'ldpc',
                  name: 'LDPC Codes',
                  year: 1960,
                  era: 'theory',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Low-density parity-check codes, which Robert Gallager devised in his 1960 doctoral dissertation at MIT. They were ignored for decades because decoding was too costly, came back in the mid 1990s, and are now used from wireless links to flash storage.',
                  children: [
                    {
                      id: 'polar-codes',
                      name: 'Polar Codes',
                      year: 2008,
                      era: 'modern',
                      kind: 'concept',
                      origin: 'Turkey',
                      summary:
                        'Erdal Arıkan’s codes, posted in July 2008, were the first with an explicit construction proven to reach channel capacity. Copies of a channel are combined until each virtual channel is either very reliable or very noisy, and data goes on the reliable ones. In November 2016 3GPP chose them for the 5G control channels, next to LDPC for data.',
                    },
                  ],
                },
                {
                  id: 'turbo-code',
                  name: 'Turbo Codes',
                  year: 1993,
                  era: 'network',
                  kind: 'concept',
                  origin: 'France',
                  summary:
                    'Error correcting codes that were the first practical ones to come close to the Shannon limit. The patent was filed in 1991 with Claude Berrou as sole inventor, the paper by Berrou, Alain Glavieux and Punya Thitimajshima followed in 1993, and 3G and 4G mobile networks use them.',
                },
                {
                  id: 'cyclic-redundancy-check',
                  name: 'Cyclic Redundancy Check',
                  year: 1961,
                  era: 'theory',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'An error detecting code that attaches the remainder of a polynomial division to a block of data, so the receiver can tell when bits were changed. W. Wesley Peterson published it in January 1961. CRCs guard Ethernet frames, disks and network links, and Intel added a CRC32 instruction to x86 with SSE4.2 in 2008.',
                },
                {
                  id: 'levenshtein-distance',
                  name: 'Levenshtein Distance',
                  year: 1965,
                  era: 'theory',
                  kind: 'concept',
                  origin: 'USSR',
                  summary:
                    'The minimum number of single character insertions, deletions or substitutions needed to turn one string into another. Vladimir Levenshtein introduced it in 1965 for error correcting codes, and it is closely tied to edit distance and sequence alignment.',
                },
              ],
            },
            {
              id: 'kolmogorov-complexity',
              name: 'Kolmogorov Complexity',
              year: 1963,
              era: 'theory',
              kind: 'concept',
              summary:
                'The information in a string measured as the length of the shortest program that prints it. Andrey Kolmogorov first published on it in 1963, it also carries the names of Ray Solomonoff and Gregory Chaitin, and no single program can compute it exactly for infinitely many strings.',
            },
            {
              id: 'viterbi-algorithm',
              name: 'Viterbi Algorithm',
              year: 1967,
              era: 'theory',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A dynamic programming method that finds the most likely sequence of hidden states behind a series of observations. Andrew Viterbi proposed it in 1967 to decode convolutional codes, and it went on to run inside GSM and CDMA phones, modems, deep space links and speech recognisers.',
            },
          ],
        },
        {
          id: 'von-neumann-architecture',
          name: 'von Neumann Architecture',
          year: 1945,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The first draft report on EDVAC described a single memory holding both program and data. The basis of most processors since.',
          facts: ['The stored program idea', 'The bottleneck between processor and memory'],
        },
        {
          id: 'harvard-architecture',
          name: 'Harvard Architecture',
          year: 1944,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Separate memory paths for program and data. Still alive in embedded processors and in cache design.',
        },
        {
          id: 'cybernetics',
          name: 'Cybernetics',
          year: 1948,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Norbert Wiener put feedback and control in one framework covering both animals and machines.',
        },
        {
          id: 'simplex-algorithm',
          name: 'Simplex Algorithm',
          year: 1947,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'George Dantzig’s method for linear programming: walk the corners of the feasible region until none is better. It grew out of his planning work for the US Army Air Force and took shape in mid-1947, once he added an objective function to the problem.',
        },
        {
          id: 'regular-expression',
          name: 'Regular Expression',
          year: 1951,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A notation for patterns in text. Stephen Cole Kleene introduced it in 1951 to describe regular languages, and it came into everyday use from 1968, when Ken Thompson built it into the QED editor.',
          children: [
            {
              id: 'knuth-morris-pratt',
              name: 'Knuth-Morris-Pratt Algorithm',
              year: 1970,
              era: 'theory',
              kind: 'concept',
              summary:
                'The first linear time algorithm for finding a pattern inside a text, using the pattern’s own structure to skip re-examining matched characters after a mismatch. James Morris and Vaughan Pratt published a technical report in 1970 and published it jointly with Donald Knuth in 1977.',
              children: [
                {
                  id: 'boyer-moore',
                  name: 'Boyer-Moore String-Search Algorithm',
                  year: 1977,
                  era: 'micro',
                  kind: 'concept',
                  summary:
                    'A string search that preprocesses the pattern, matches from its tail and jumps ahead multiple characters at a time, running faster as the pattern grows longer. Robert Boyer and J Strother Moore published it in 1977 and it remains the standard benchmark for practical string search.',
                },
              ],
            },
          ],
        },
        {
          id: 'hash-table',
          name: 'Hash Table',
          year: 1953,
          era: 'theory',
          kind: 'concept',
          summary:
            'Compute an index from the key and look there, so finding an item takes about as long with a million entries as with ten. Hans Peter Luhn described hashing with chaining in an internal IBM memorandum in January 1953.',
          children: [
            {
              id: 'bloom-filter',
              name: 'Bloom Filter',
              year: 1970,
              era: 'theory',
              kind: 'concept',
              summary:
                'A compact probabilistic structure that answers whether an item is possibly in a set or definitely not, with false positives but never false negatives. Burton Howard Bloom conceived it in 1970 for cases where error-free hashing would need too much memory, such as a hyphenation dictionary that would otherwise go to disk.',
            },
            {
              id: 'consistent-hashing',
              name: 'Consistent Hashing',
              year: 1997,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A way of hashing in which resizing the table moves only a small share of the keys, so cache servers can come and go. David Karger and colleagues at MIT named it in a 1997 paper on web caching, and two of the authors, Daniel Lewin and Tom Leighton, founded Akamai on it in 1998.',
              children: [
                {
                  id: 'chord',
                  name: 'Chord',
                  year: 2001,
                  era: 'modern',
                  kind: 'network',
                  origin: 'USA',
                  summary:
                    'A distributed hash table from MIT that places keys and machines on one ring and finds any key in a logarithmic number of hops. One of the four original DHT protocols, its 2001 paper won the SIGCOMM Test of Time award in 2011.',
                },
              ],
            },
          ],
        },
        {
          id: 'linked-list',
          name: 'Linked List',
          year: 1956,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Each element points to the next, so items go in or out without moving the rest. Allen Newell, Cliff Shaw and Herbert Simon built it in 1955 and 1956 at RAND and Carnegie Mellon as the main structure of their Information Processing Language.',
          children: [
            {
              id: 'skip-list',
              name: 'Skip List',
              year: 1989,
              era: 'personal',
              kind: 'concept',
              summary:
                'A sorted linked list with extra layers of shortcut links chosen at random, which gives logarithmic search and insertion on average with no rebalancing. William Pugh invented it in 1989 and published it in 1990 as a probabilistic alternative to balanced trees.',
            },
            {
              id: 'disjoint-set',
              name: 'Disjoint-Set Data Structure',
              year: 1964,
              era: 'theory',
              kind: 'concept',
              summary:
                'Also known as union-find, a data structure that tracks disjoint sets and merges them in near constant amortised time. Bernard Galler and Michael Fischer described the forest representation in 1964, and Robert Tarjan proved its inverse Ackermann bound in 1975.',
            },
          ],
        },
        {
          id: 'dijkstra-algorithm',
          name: "Dijkstra's Algorithm",
          year: 1956,
          era: 'theory',
          kind: 'concept',
          origin: 'Netherlands',
          summary:
            'Shortest paths from one node to every other in a weighted graph. Edsger Dijkstra conceived it in 1956 and published it in 1959, and link state routing such as OSPF and IS-IS still runs it.',
        },
        {
          id: 'quicksort',
          name: 'Quicksort',
          year: 1959,
          era: 'theory',
          kind: 'concept',
          origin: 'England',
          summary:
            'Tony Hoare’s divide and conquer sort: pick a pivot, split the rest around it, recurse. Developed in 1959, published in 1961, and still one of the most used sorting algorithms.',
        },
        {
          id: 'cooley-tukey-fft',
          name: 'Cooley-Tukey FFT',
          year: 1965,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'James Cooley and John Tukey showed how to compute a discrete Fourier transform in N log N steps by splitting it into smaller ones. Gauss had found the trick long before, but their 1965 paper is what made FFTs popular.',
        },
        {
          id: 'complexity-theory',
          name: 'Complexity Theory',
          year: 1965,
          era: 'theory',
          kind: 'concept',
          summary:
            'Solvable is not enough; how many steps it takes matters. The classes P and NP came out of that question.',
          children: [
            {
              id: 'cook-levin',
              name: 'NP-completeness',
              year: 1971,
              era: 'theory',
              kind: 'concept',
              summary:
                'Stephen Cook showed satisfiability to be among the hardest problems in NP. Whether P equals NP is still open.',
            },
            {
              id: 'strassen-algorithm',
              name: 'Strassen Algorithm',
              year: 1969,
              era: 'theory',
              kind: 'concept',
              summary:
                'Volker Strassen showed in 1969 that two matrices can be multiplied in fewer steps than the schoolbook method needs, proving the obvious algorithm was not optimal. It set off the long search for the true cost of matrix multiplication.',
            },
          ],
        },
        {
          id: 'actor-model',
          name: 'Actor Model',
          year: 1973,
          era: 'theory',
          kind: 'concept',
          summary:
            'A mathematical model of concurrent computation in which actors hold private state and affect each other only by sending messages. Carl Hewitt, Peter Bishop and Richard Steiger published it in 1973, and several practical concurrent systems are built on it.',
        },
        {
          id: 'csp',
          name: 'Communicating Sequential Processes',
          year: 1978,
          era: 'theory',
          kind: 'concept',
          summary:
            'A formal language for describing how concurrent processes interact by passing messages over channels, first described by Tony Hoare in a 1978 article. It shaped occam and influenced Erlang and Go.',
          children: [
            {
              id: 'transputer',
              name: 'Transputer',
              year: 1984,
              era: 'micro',
              kind: 'processor',
              origin: 'England',
              summary:
                'A family of microprocessors from Inmos in Bristol built for parallel computing, each with its own memory and serial links to other transputers. Announced in 1983 and first released in 1984, they were meant to be programmed in occam, which is based on CSP. The 32 bit T414 followed in October 1985.',
            },
          ],
        },
        {
          id: 'euclidean-algorithm',
          name: 'Euclidean Algorithm',
          year: -300,
          era: 'theory',
          kind: 'concept',
          summary:
            'A method for the greatest common divisor of two whole numbers, described by Euclid in his Elements around 300 BC and one of the oldest algorithms still in common use. Gabriel Lamé’s 1844 analysis of its steps is counted as the start of computational complexity theory, and its extended form finds the inverses that RSA needs.',
        },
        {
          id: 'petri-net',
          name: 'Petri Net',
          year: 1962,
          era: 'theory',
          kind: 'concept',
          origin: 'Germany',
          summary:
            'A graph of places, transitions and tokens with exact rules for how tokens move, used to model and analyse concurrent and distributed systems. Carl Adam Petri set it out in his 1962 dissertation, though he may have drawn the first ones in 1939 to describe chemical processes.',
        },
        {
          id: 'hoare-logic',
          name: 'Hoare Logic',
          year: 1969,
          era: 'theory',
          kind: 'concept',
          origin: 'UK',
          summary:
            'Logical rules for proving a program correct, built on triples of precondition, command and postcondition. Tony Hoare proposed it in 1969, building on Robert Floyd’s similar system for flowcharts.',
          children: [
            {
              id: 'separation-logic',
              name: 'Separation Logic',
              year: 2001,
              era: 'modern',
              kind: 'concept',
              summary:
                'An extension of Hoare logic for programs that share and change memory through pointers, worked out by John Reynolds, Peter O’Hearn, Samin Ishtiaq and Hongseok Yang between 1999 and 2002. Facebook’s Infer analyser is built on it and by 2015 was finding hundreds of bugs a month before they shipped.',
            },
          ],
        },
        {
          id: 'abstract-interpretation',
          name: 'Abstract Interpretation',
          year: 1977,
          era: 'micro',
          kind: 'concept',
          origin: 'France',
          summary:
            'A theory of sound approximation of what a program can do, computed without running it in full. Patrick and Radhia Cousot set it out at POPL in 1977, and it underpins static analysers that prove programs free of whole classes of bugs.',
        },
        {
          id: 'model-checking',
          name: 'Model Checking',
          year: 1981,
          era: 'micro',
          kind: 'concept',
          summary:
            'Checking every state of a finite model of a system against a specification in temporal logic, automatically. Edmund Clarke and Allen Emerson published it in 1981 and Jean-Pierre Queille and Joseph Sifakis independently in 1982. Clarke, Emerson and Sifakis shared the 2007 Turing Award for it, and it is used most on hardware designs.',
        },
      ],
    },
  ],
}
