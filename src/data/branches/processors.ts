import type { ComputerDatum } from '../types'

/**
 * Components and processors.
 *
 * This is the branch where the family tree metaphor is most literal: an
 * instruction set architecture really is inherited, and x86 and ARM are both
 * unbroken chains of backwards compatibility running for four decades.
 */
export const processors: ComputerDatum = {
  id: 'processors',
  name: 'Components and Processors',
  era: 'micro',
  kind: 'group',
  summary:
    'Tube to transistor, transistor to chip. Descent is literal on this branch: an instruction set really is inherited.',
  children: [
    {
      id: 'vliw',
      name: 'Very Long Instruction Word',
      year: 1987,
      era: 'micro',
      kind: 'concept',
      origin: 'USA',
      summary:
        'Let the compiler, not the hardware, pack operations that can run in parallel into one wide instruction. Josh Fisher worked it out at Yale in the early 1980s, and his company Multiflow shipped the first TRACE machines in 1987.',
    },
    {
      id: 'components',
      name: 'Basic Components',
      era: 'transistor',
      kind: 'group',
      summary: 'The physical parts that switch and remember.',
      children: [
        {
          id: 'vacuum-tube',
          name: 'Vacuum Tube',
          year: 1904,
          era: 'tube',
          kind: 'component',
          summary:
            'The first electronic element able to switch and amplify. Fast, but hot, bulky, and short lived.',
        },
        {
          id: 'transistor',
          name: 'Transistor',
          year: 1947,
          era: 'transistor',
          kind: 'component',
          origin: 'USA',
          summary:
            'Bardeen, Brattain, and Shockley demonstrated the point contact transistor at Bell Labs. It does the tube’s job cold, small, and durable.',
          facts: ['Nobel Prize in Physics, 1956', 'Opened the semiconductor era'],
          children: [
            {
              id: 'tradic',
              name: 'TRADIC',
              year: 1954,
              era: 'transistor',
              kind: 'machine',
              origin: 'USA',
              summary:
                'Bell Labs’ transistor computer for the US Air Force, completed in 1954 with 684 transistors and over 10,000 germanium diodes. It is claimed as the first fully transistorised computer, but its 1 MHz clock was powered by a vacuum tube supply, so the claim is disputed.',
            },
            {
              id: 'mosfet',
              name: 'MOSFET',
              year: 1959,
              era: 'transistor',
              kind: 'component',
              origin: 'USA',
              summary:
                'The field effect transistor developed by Mohamed Atalla and Dawon Kahng. Almost every transistor made today is one of these.',
              facts: ['The most manufactured object in history'],
              children: [
                {
                  id: 'finfet',
                  name: 'FinFET',
                  year: 1999,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'A transistor whose channel stands up as a fin with the gate wrapped around it, built at Berkeley by Chenming Hu’s group and Digh Hisamoto in 1999 from Hisamoto’s 1989 design. Intel announced it as Tri-Gate at 22 nm in 2011, and it became the transistor of leading chips for a decade.',
                  children: [
                    {
                      id: 'gaafet',
                      name: 'Gate-All-Around FET',
                      year: 2022,
                      era: 'modern',
                      kind: 'component',
                      origin: 'South Korea',
                      summary:
                        'The gate wraps the channel on every side, using stacked nanosheets instead of a single fin. Samsung started initial production of its 3 nm node with it, under the name MBCFET, in June 2022.',
                      children: [
                        {
                          id: 'intel-18a',
                          name: 'Intel 18A',
                          year: 2025,
                          era: 'modern',
                          kind: 'component',
                          origin: 'USA',
                          summary:
                            'Intel’s 1.8 nm class process, which pairs its RibbonFET gate all around transistors with PowerVia, power delivered from the back of the wafer so the front is left for signals. It entered high volume manufacturing in late 2025, and Panther Lake laptop chips, launched in January 2026, were its first product.',
                        },
                        {
                          id: 'backside-power-delivery',
                          name: 'Backside Power Delivery',
                          year: 2026,
                          era: 'modern',
                          kind: 'component',
                          origin: 'USA',
                          summary:
                            'Moving a chip’s power wiring to the back of the wafer so the front carries only signals, which cuts power loss and leaves room for denser, faster logic. Intel shipped it first as PowerVia on its 18A process, in the Panther Lake laptop chips launched in January 2026; TSMC and Samsung plan their own later.',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'core-memory',
          name: 'Magnetic Core Memory',
          year: 1951,
          era: 'transistor',
          kind: 'component',
          summary:
            'Bits held in the magnetisation of small ferrite rings. Main memory for twenty years, and it survives a power cut.',
          children: [
            {
              id: 'mram',
              name: 'Magnetoresistive RAM',
              year: 2006,
              era: 'modern',
              kind: 'component',
              origin: 'USA',
              summary:
                'Memory that keeps bits in magnetic domains, so it holds data without power and still reads and writes like RAM. Freescale began selling the first commercial chip, 4 Mbit at about 25 dollars, in July 2006.',
            },
          ],
        },
        {
          id: 'memristor',
          name: 'Memristor',
          year: 1971,
          era: 'theory',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Leon Chua argued in 1971 that a fourth basic circuit element belonged beside the resistor, capacitor and inductor, one whose resistance depends on the charge that has passed through it. Devices with memristive behaviour have been built since, but an ideal memristor has yet to be shown.',
        },
        {
          id: 'integrated-circuit',
          name: 'Integrated Circuit',
          year: 1958,
          era: 'integrated',
          kind: 'component',
          origin: 'USA',
          summary:
            'Jack Kilby put multiple components on one piece of semiconductor; Robert Noyce found the planar, manufacturable form a year later. The birth of the chip.',
          facts: ['Kilby, Nobel Prize in Physics 2000', 'Noyce’s planar process enabled mass production'],
          children: [
            {
              id: 'fpga',
              name: 'FPGA',
              year: 1985,
              era: 'micro',
              kind: 'component',
              origin: 'USA',
              summary:
                'A chip whose logic blocks and the wiring between them can be programmed after manufacture. Xilinx produced the first commercially viable one, the XC2064, with 64 configurable logic blocks, in 1985.',
            },
            {
              id: 'moores-law',
              name: "Moore's Law",
              year: 1965,
              era: 'integrated',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Gordon Moore observed that the component count per chip doubles at a regular interval. Not a law of nature but a target the industry set itself.',
            },
            {
              id: 'euv-lithography',
              name: 'EUV Lithography',
              year: 2019,
              era: 'modern',
              kind: 'concept',
              summary:
                'Chip patterning with 13.5 nm extreme ultraviolet light, in high volume manufacturing from 2019. As of 2025 ASML is the only company selling the machines, which leading 5 nm and 3 nm chips depend on.',
              children: [
                {
                  id: 'high-na-euv',
                  name: 'High-NA EUV',
                  year: 2023,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'Netherlands',
                  summary:
                    'EUV lithography with a numerical aperture of 0.55 instead of 0.33, using bigger mirrors so that finer features print in one exposure. After a decade of work ASML shipped the first modules of the first machine, the TWINSCAN EXE:5000, to Intel in December 2023.',
                },
              ],
            },
            {
              id: 'tsmc',
              name: 'TSMC and the Foundry Model',
              year: 1987,
              era: 'micro',
              kind: 'concept',
              origin: 'Taiwan',
              summary:
                'Morris Chang founded the Taiwan Semiconductor Manufacturing Company in 1987 as the first dedicated semiconductor foundry, making chips that other companies design. Splitting design from manufacture is what lets fabless companies such as Nvidia and Qualcomm exist.',
            },
          ],
        },
        {
          id: 'dram',
          name: 'DRAM',
          year: 1970,
          era: 'micro',
          kind: 'component',
          origin: 'USA',
          summary:
            'Memory that keeps each bit as a charge on a capacitor and must refresh it. Robert Dennard invented the one transistor cell at IBM in 1966; the first commercial DRAM, Intel’s 1103 of October 1970, still used a three transistor cell from Honeywell. It replaced core memory in many machines and is still main memory today.',
          children: [
            {
              id: 'lpddr',
              name: 'LPDDR',
              year: 2006,
              era: 'mobile',
              kind: 'component',
              summary:
                'Low power DDR memory for phones, tablets and thin laptops, usually soldered beside the processor rather than fitted in modules. The first version came in 2006 and went into the iPhone 3GS and the first iPad; JEDEC published LPDDR2 in 2009.',
            },
            {
              id: 'gddr-sdram',
              name: 'GDDR SDRAM',
              year: 1998,
              era: 'micro',
              kind: 'component',
              origin: 'South Korea',
              summary:
                'Double data rate memory built for graphics chips, where bandwidth matters more than anything else. Samsung introduced it as a 16 Mbit DDR SGRAM chip in 1998, and generations up to GDDR7 have sat beside graphics processors since.',
            },
            {
              id: 'ddr5',
              name: 'DDR5 SDRAM',
              year: 2020,
              era: 'modern',
              kind: 'component',
              summary:
                'The fifth generation of double data rate memory, meant to double the bandwidth of DDR4 at lower power, with modules of up to 512 GB. JEDEC released the standard on 14 July 2020.',
            },
            {
              id: 'high-bandwidth-memory',
              name: 'High Bandwidth Memory',
              year: 2013,
              era: 'modern',
              kind: 'component',
              summary:
                'DRAM dies stacked on top of each other and set beside the processor, for far more bandwidth than memory on a board. JEDEC adopted it in October 2013, AMD’s Fiji GPUs shipped it first in 2015, and it now feeds the large AI accelerators.',
              children: [
                {
                  id: 'hbm4',
                  name: 'HBM4',
                  year: 2025,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'The fourth generation High Bandwidth Memory standard (JESD270-4), published by JEDEC in April 2025. It doubles the stack interface width to 2048 bits and independent channels to 32 per stack, pushing bandwidth to 2 TB/s and above for AI accelerators.',
                },
              ],
            },
            {
              id: 'rowhammer',
              name: 'Rowhammer',
              year: 2014,
              era: 'modern',
              kind: 'concept',
              summary:
                'A flaw of dense DRAM in which reading the same memory rows many times flips bits in neighbouring rows. A 2014 analysis named the effect, and in March 2015 Google’s Project Zero showed two working privilege escalation exploits based on it.',
            },
          ],
        },
        {
          id: 'flash-memory',
          name: 'Flash Memory',
          year: 1984,
          era: 'modern',
          kind: 'component',
          origin: 'Japan',
          summary:
            'Fujio Masuoka invented it at Toshiba in 1980, and he and his colleagues presented NOR flash in 1984 and NAND flash in 1987. The basis of the phone and the SSD.',
          children: [
            {
              id: 'compactflash',
              name: 'CompactFlash',
              year: 1994,
              era: 'personal',
              kind: 'component',
              origin: 'USA',
              summary:
                'SanDisk’s flash memory card of 1994, built on a small version of the 16 bit PCMCIA interface. It became one of the most successful early memory card formats, and CFexpress has since replaced it in high end cameras.',
            },
            {
              id: 'xpoint-3d',
              name: '3D XPoint',
              year: 2015,
              era: 'modern',
              kind: 'component',
              summary:
                'A non-volatile memory developed jointly by Intel and Micron that stores bits as a change of resistance in a stackable cross grid. Announced in July 2015, it was sold as Intel Optane from April 2017 to July 2022 and then discontinued.',
            },
          ],
        },
        {
          id: 'delay-line-memory',
          name: 'Delay-Line Memory',
          year: 1944,
          era: 'tube',
          kind: 'component',
          origin: 'USA',
          summary:
            'Bits kept alive as pulses circulating through a column of mercury, read and rewritten as they came round. J. Presper Eckert turned radar delay lines into computer memory from 1944, and EDSAC began work with 16 of them.',
        },
        {
          id: 'williams-tube',
          name: 'Williams Tube',
          year: 1947,
          era: 'tube',
          kind: 'component',
          origin: 'UK',
          summary:
            'The first random access digital memory, storing bits as charged dots on a cathode ray tube. Freddie Williams and Tom Kilburn patented it in 1946 and 1947, and the Manchester Baby was built to test it.',
        },
        {
          id: 'eprom',
          name: 'EPROM',
          year: 1971,
          era: 'micro',
          kind: 'component',
          summary:
            'Read only memory that can be erased with ultraviolet light through a quartz window and programmed again. Dov Frohman invented it in 1971; each bit is a floating-gate transistor.',
        },
      ],
    },
    {
      id: 'intel-line',
      name: 'Intel and x86',
      era: 'micro',
      kind: 'group',
      summary: 'Four decades of unbroken backwards compatibility.',
      children: [
        {
          id: 'transmeta-crusoe',
          name: 'Transmeta Crusoe',
          year: 2000,
          era: 'modern',
          kind: 'processor',
          origin: 'USA',
          summary:
            'An x86 compatible processor whose hardware was a VLIW core, with Code Morphing Software translating x86 instructions on the fly. The simpler hardware drew less power than other x86 chips at the same clock.',
        },
        {
          id: 'intel-4004',
          name: 'Intel 4004',
          year: 1971,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'The first product to compress a computer’s processing unit onto one chip. Designed for a Japanese calculator order by Federico Faggin’s team.',
          facts: ['2300 transistors', '4 bit, 740 kHz', 'ENIAC-class throughput, palm sized'],
          children: [
            {
              id: 'intel-8008',
              name: 'Intel 8008',
              year: 1972,
              era: 'micro',
              kind: 'processor',
              origin: 'USA',
              summary:
                'An early 8 bit microprocessor, introduced in April 1972. Computer Terminal Corporation designed its architecture for the Datapoint 2200 terminal and Intel built it.',
              children: [
                {
                  id: 'intel-8080',
                  name: 'Intel 8080',
                  year: 1974,
                  era: 'micro',
                  kind: 'processor',
                  origin: 'USA',
                  summary:
                    'The chip that made the personal computer possible, and the processor under the Altair 8800 and CP/M.',
                  children: [
                    {
                      id: 'intel-8085',
                      name: 'Intel 8085',
                      year: 1976,
                      era: 'micro',
                      kind: 'processor',
                      origin: 'USA',
                      summary: 'Single 5 volt supply. Widely used in embedded systems for years.',
                    },
                    {
                      id: 'intel-8086',
                      name: 'Intel 8086',
                      year: 1978,
                      era: 'micro',
                      kind: 'processor',
                      origin: 'USA',
                      summary:
                        'The start of the x86 instruction set. Today’s desktop and server processors are still its descendants.',
                      facts: ['29,000 transistors', '16 bit, 5 MHz'],
                      children: [
                        {
                          id: 'intel-8088',
                          name: 'Intel 8088',
                          year: 1979,
                          era: 'micro',
                          kind: 'processor',
                          origin: 'USA',
                          summary:
                            'A cheaper 8086 with an 8 bit data bus. The IBM PC picked it, and that decided x86’s future.',
                        },
                        {
                          id: 'intel-80286',
                          name: 'Intel 80286',
                          year: 1982,
                          era: 'micro',
                          kind: 'processor',
                          origin: 'USA',
                          summary: 'Protected mode and 16 MB of addressing. The processor of the IBM PC/AT.',
                          children: [
                            {
                              id: 'intel-80386',
                              name: 'Intel 80386',
                              year: 1985,
                              era: 'micro',
                              kind: 'processor',
                              origin: 'USA',
                              summary:
                                '32 bit x86, paged virtual memory, and virtual 8086 mode. Modern PC operating systems became possible with this chip.',
                              children: [
                                {
                                  id: 'intel-80486',
                                  name: 'Intel 80486',
                                  year: 1989,
                                  era: 'micro',
                                  kind: 'processor',
                                  origin: 'USA',
                                  summary:
                                    'On chip cache, on chip floating point, and a pipeline. Over a million transistors.',
                                  children: [
                                    {
                                      id: 'pentium',
                                      name: 'Intel Pentium',
                                      year: 1993,
                                      era: 'modern',
                                      kind: 'processor',
                                      origin: 'USA',
                                      summary:
                                        'Superscalar x86, issuing two instructions at once. Also where the brand name replaced the part number.',
                                      children: [
                                        {
                                          id: 'pentium-pro',
                                          name: 'Pentium Pro',
                                          year: 1995,
                                          era: 'modern',
                                          kind: 'processor',
                                          origin: 'USA',
                                          summary:
                                            'Out of order execution and internal RISC-like micro-operations. Twenty years of x86 core design descend from it.',
                                          children: [
                                            {
                                              id: 'pentium-4',
                                              name: 'Pentium 4',
                                              year: 2000,
                                              era: 'modern',
                                              kind: 'processor',
                                              origin: 'USA',
                                              summary:
                                                'The NetBurst architecture pushed clock speed to its limit. Hitting the thermal wall forced a change of direction.',
                                              children: [
                                                {
                                                  id: 'intel-core',
                                                  name: 'Intel Core',
                                                  year: 2006,
                                                  era: 'modern',
                                                  kind: 'processor',
                                                  origin: 'USA',
                                                  summary:
                                                    'Core count and efficiency instead of clock speed. The multicore desktop era starts here.',
                                                  children: [
                                                    {
                                                      id: 'intel-core-i',
                                                      name: 'Core i series',
                                                      year: 2008,
                                                      era: 'modern',
                                                      kind: 'processor',
                                                      origin: 'USA',
                                                      summary:
                                                        'The memory controller moved inside the processor with Nehalem in November 2008. Graphics followed in the same package in January 2010, and onto the same die with Sandy Bridge in 2011.',
                                                      children: [
                                                        {
                                                          id: 'intel-sgx',
                                                          name: 'Intel SGX',
                                                          year: 2015,
                                                          era: 'modern',
                                                          kind: 'concept',
                                                          summary:
                                                            'Processor instructions that let a program keep code and data in an encrypted region of memory, an enclave, that even the operating system cannot read. Intel introduced it in 2015 with the sixth generation Core processors based on Skylake.',
                                                        },
                                                        {
                                                          id: 'rdrand',
                                                          name: 'RDRAND',
                                                          year: 2012,
                                                          era: 'modern',
                                                          kind: 'concept',
                                                          origin: 'USA',
                                                          summary:
                                                            'A processor instruction that returns random numbers from a generator on the chip, seeded by an on-chip entropy source and built to the NIST SP 800-90A standard. Intel introduced it around 2012 in its Ivy Bridge processors and AMD added it in June 2015; the companion RDSEED, from Broadwell, gives lower level access to the entropy source.',
                                                        },
                                                      ],
                                                    },
                                                  ],
                                                },
                                              ],
                                            },
                                          ],
                                        },
                                        {
                                          id: 'mmx',
                                          name: 'MMX',
                                          year: 1997,
                                          era: 'modern',
                                          kind: 'concept',
                                          origin: 'USA',
                                          summary:
                                            'Intel’s first SIMD extension to x86, one instruction working on several small values at once, introduced with the Pentium MMX in January 1997. SSE and AVX extended it.',
                                        },
                                      ],
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'itanium',
          name: 'Itanium',
          year: 2001,
          era: 'modern',
          kind: 'processor',
          origin: 'USA',
          summary:
            'A 64 bit processor family for the IA-64 architecture, which began at HP and was developed jointly with Intel. It launched in June 2001 to replace x86 and RISC in servers but was overtaken by AMD64 and later discontinued.',
        },
      ],
    },
    {
      id: 'eight-bit-processors',
      name: '8 Bit Rivals',
      era: 'micro',
      kind: 'group',
      summary: 'The cheap chips that carried the home computer generation.',
      children: [
        {
          id: 'motorola-6800',
          name: 'Motorola 6800',
          year: 1974,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary: 'A clean, regular instruction set. Engineers who left the team went on to build the 6502.',
          children: [
            {
              id: 'mos-6502',
              name: 'MOS 6502',
              year: 1975,
              era: 'micro',
              kind: 'processor',
              origin: 'USA',
              summary:
                'Sold at a sixth of its rivals’ price. It sat inside the Apple II, the Commodore 64, Atari machines, and the NES, and made the home computer possible.',
              facts: ['Launch price 25 dollars', 'Around 3500 transistors'],
              children: [
                {
                  id: 'wdc-65c816',
                  name: 'WDC 65C816',
                  year: 1984,
                  era: 'micro',
                  kind: 'processor',
                  origin: 'USA',
                  summary:
                    'The 16 bit compatible successor to the 6502, finished in March 1984 and fully released in 1985. Used in the Apple IIGS and, modified, the Super Nintendo.',
                },
              ],
            },
          ],
        },
        {
          id: 'zilog-z80',
          name: 'Zilog Z80',
          year: 1976,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'Federico Faggin left Intel and built a chip that ran 8080 software but did more. The processor of the ZX Spectrum, MSX, and countless embedded devices.',
          facts: ['In production until 2024, 48 years after release'],
        },
        {
          id: 'tms1000',
          name: 'TI TMS1000',
          year: 1974,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'The first high volume, general purpose commercial microcontroller, combining processor, memory, and I/O on one chip. Its designers had built TI’s first single chip microcontroller, the TMS1802NC calculator chip, in 1971.',
        },
      ],
    },
    {
      id: 'motorola-68k',
      name: 'The Motorola 68000 Line',
      era: 'micro',
      kind: 'group',
      summary: 'The processor behind the 1980s workstation and the graphical desktop.',
      children: [
        {
          id: 'mc68000',
          name: 'Motorola 68000',
          year: 1979,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'A regular architecture that showed the programmer 32 bits and a wide address space. Used by the Macintosh, Amiga, Atari ST, and Sun workstations.',
          facts: ['68,000 transistors', '16 MB linear address space'],
          children: [
            {
              id: 'mc68020',
              name: 'Motorola 68020',
              year: 1984,
              era: 'micro',
              kind: 'processor',
              origin: 'USA',
              summary: 'A full 32 bit data bus and an on chip instruction cache.',
              children: [
                {
                  id: 'mc68040',
                  name: 'Motorola 68040',
                  year: 1990,
                  era: 'modern',
                  kind: 'processor',
                  origin: 'USA',
                  summary:
                    'Integrated floating point and memory management. The last strong desktop generation of the 68k line.',
                },
              ],
            },
            {
              id: 'dragonball',
              name: 'DragonBall',
              year: 1995,
              era: 'mobile',
              kind: 'processor',
              origin: 'USA',
              summary: 'A low power 68000 core. It sat inside the Palm handhelds.',
            },
          ],
        },
      ],
    },
    {
      id: 'risc',
      name: 'The RISC Line',
      era: 'micro',
      kind: 'group',
      summary:
        'Shrink the instruction set and trust the compiler. Simple instructions, fixed length, deep pipelines.',
      children: [
        {
          id: 'pa-risc',
          name: 'PA-RISC',
          year: 1986,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'Hewlett-Packard’s RISC architecture, launched on 26 February 1986 in the HP 3000 Series 930 and HP 9000 Model 840. Itanium, designed with Intel, succeeded it.',
        },
        {
          id: 'ibm-801',
          name: 'IBM 801',
          year: 1980,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'The first serious research project behind RISC, prompted by the finding that real programs barely use complex instructions.',
        },
        {
          id: 'berkeley-risc',
          name: 'Berkeley RISC',
          year: 1981,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'David Patterson’s project. Register windows came from here, and so did SPARC.',
          children: [
            {
              id: 'sparc',
              name: 'SPARC',
              year: 1987,
              era: 'modern',
              kind: 'processor',
              origin: 'USA',
              summary:
                'Sun’s openly specified RISC architecture. It carried the Unix workstation and server market for a long time.',
            },
          ],
        },
        {
          id: 'mips',
          name: 'MIPS',
          year: 1985,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary:
            'John Hennessy’s design, exposing the pipeline to software. Used in SGI workstations, the PlayStation, and networking gear.',
          children: [
            {
              id: 'mips-r4000',
              name: 'MIPS R4000',
              year: 1991,
              era: 'modern',
              kind: 'processor',
              origin: 'USA',
              summary: 'One of the first 64 bit microprocessors to ship.',
            },
            {
              id: 'loongson',
              name: 'Loongson',
              year: 2002,
              era: 'micro',
              kind: 'processor',
              origin: 'China',
              summary:
                'A family of Chinese processors begun at the Institute of Computing Technology of the Chinese Academy of Sciences, whose first chip, the 32 bit Godson-1, came out in 2002. Early chips were MIPS compatible, and later ones use the in house LoongArch architecture.',
            },
          ],
        },
        {
          id: 'power',
          name: 'IBM POWER',
          year: 1990,
          era: 'modern',
          kind: 'processor',
          origin: 'USA',
          summary: 'The commercial product of the 801 research, and the processor of RS/6000 workstations.',
          children: [
            {
              id: 'powerpc',
              name: 'PowerPC',
              year: 1992,
              era: 'modern',
              kind: 'processor',
              origin: 'USA',
              summary:
                'The Apple, IBM, and Motorola alliance. Macs used it from 1994 to 2006, as did the GameCube and the Xbox 360.',
            },
          ],
        },
        {
          id: 'arm1',
          name: 'Acorn ARM1',
          year: 1985,
          era: 'micro',
          kind: 'processor',
          origin: 'England',
          summary:
            'A plain 25,000 transistor RISC designed by two engineers at Acorn. Low power was not a goal but a consequence of needing a cheap plastic package.',
          facts: ['Worked on the first attempt', 'Power draw came out far below expectations'],
          children: [
            {
              id: 'arm2',
              name: 'ARM2',
              year: 1986,
              era: 'micro',
              kind: 'processor',
              origin: 'England',
              summary: 'The processor of the Acorn Archimedes, with a multiplier added.',
              children: [
                {
                  id: 'arm6',
                  name: 'ARM6',
                  year: 1991,
                  era: 'mobile',
                  kind: 'processor',
                  origin: 'England',
                  summary:
                    'The first core licensed after ARM Ltd was founded. The Apple Newton used it.',
                  children: [
                    {
                      id: 'arm7tdmi',
                      name: 'ARM7TDMI',
                      year: 1994,
                      era: 'mobile',
                      kind: 'processor',
                      origin: 'England',
                      summary:
                        'The core that added the 16 bit Thumb instructions. It ran the Nokia 6110, the first ARM powered GSM phone, and the Nokia phones after it, and the Game Boy Advance used it too.',
                      children: [
                        {
                          id: 'arm-cortex-a',
                          name: 'ARM Cortex-A',
                          year: 2005,
                          era: 'modern',
                          kind: 'processor',
                          origin: 'England',
                          summary:
                            'ARM’s application processor family of the smartphone era, from the ARMv7-A Cortex-A8 to today’s ARMv9 cores.',
                          children: [
                            {
                              id: 'apple-a4',
                              name: 'Apple A4',
                              year: 2010,
                              era: 'modern',
                              kind: 'processor',
                              origin: 'USA',
                              summary:
                                'Apple’s first in house system on chip, used in the iPad and the iPhone 4.',
                              children: [
                                {
                                  id: 'apple-m1',
                                  name: 'Apple M1',
                                  year: 2020,
                                  era: 'modern',
                                  kind: 'processor',
                                  origin: 'USA',
                                  summary:
                                    'The chip that moved the Mac from x86 to ARM. Unified memory and low power draw made ARM credible on the desktop.',
                                  facts: ['Memory in the same package as the processor', '5 nanometre process'],
                                  children: [
                                    {
                                      id: 'apple-m5',
                                      name: 'Apple M5',
                                      year: 2025,
                                      era: 'modern',
                                      kind: 'processor',
                                      origin: 'USA',
                                      summary:
                                        'Apple’s fifth generation Apple silicon processor family, announced on 15 October 2025 on TSMC’s third-generation 3-nanometre process. It puts a dedicated Neural Accelerator inside each GPU core alongside an updated Neural Engine for local AI workloads.',
                                    },
                                  ],
                                },
                                {
                                  id: 'apple-neural-engine',
                                  name: 'Apple Neural Engine',
                                  year: 2017,
                                  era: 'modern',
                                  kind: 'processor',
                                  origin: 'USA',
                                  summary:
                                    'Apple’s machine learning accelerator, first built into the A11 Bionic chip of the iPhone 8 and iPhone X in 2017. Every A series and M series chip since has one.',
                                },
                                {
                                  id: 'apple-c1',
                                  name: 'Apple C1',
                                  year: 2025,
                                  era: 'modern',
                                  kind: 'component',
                                  origin: 'USA',
                                  summary:
                                    'Apple’s first custom in-house cellular modem, announced on 19 February 2025 inside the iPhone 16e. Designed as part of Apple silicon for low power draw, it delivers 5G connectivity alongside Apple’s own application processors.',
                                },
                              ],
                            },
                            {
                              id: 'snapdragon',
                              name: 'Qualcomm Snapdragon',
                              year: 2007,
                              era: 'modern',
                              kind: 'processor',
                              summary:
                                'Qualcomm’s systems on chip, produced from November 2007, with an ARM based CPU, an Adreno GPU, signal processors and often a cellular modem in one package. The first ones used Scorpion, a core Qualcomm designed itself, and later ones mix licensed ARM cores with in house ones.',
                              children: [
                                {
                                  id: 'qualcomm-oryon',
                                  name: 'Qualcomm Oryon',
                                  year: 2024,
                                  era: 'modern',
                                  kind: 'processor',
                                  origin: 'USA',
                                  summary:
                                    'Qualcomm’s own Arm CPU cores, begun in 2021 when it bought the start-up NuVia and first released in June 2024 in the Snapdragon X laptop chips. They are its first custom core design for phone chips since the original Kryo.',
                                },
                              ],
                            },
                            {
                              id: 'arm-neoverse',
                              name: 'Arm Neoverse',
                              year: 2019,
                              era: 'modern',
                              kind: 'processor',
                              origin: 'England',
                              summary:
                                'Arm’s cores for servers and data centres. The first, Neoverse N1, announced on 20 February 2019, was derived from the Cortex-A76 and became the core of the 64 core AWS Graviton2 and the Ampere Altra.',
                              children: [
                                {
                                  id: 'google-axion',
                                  name: 'Google Axion',
                                  year: 2024,
                                  era: 'modern',
                                  kind: 'processor',
                                  origin: 'USA',
                                  summary:
                                    'Google’s first custom general-purpose Arm data centre CPU, built on Arm Neoverse V2 cores and unveiled on 9 April 2024. Paired with Google’s Titanium offload silicon, it powers C4A cloud instances for general compute, databases and machine learning inference.',
                                },
                              ],
                            },
                          ],
                        },
                        {
                          id: 'arm-trustzone',
                          name: 'ARM TrustZone',
                          year: 2004,
                          era: 'modern',
                          kind: 'concept',
                          origin: 'England',
                          summary:
                            'Security extensions that run secure code in a domain of its own beside the normal operating system on the same ARM processor. Announced in 2003, it first came in the ARM1176JZ-S and ARM1176JZF-S cores, released to partners in 2004.',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'risc-v',
          name: 'RISC-V',
          year: 2010,
          era: 'modern',
          kind: 'processor',
          origin: 'USA',
          summary:
            'A royalty free, open instruction set that started at Berkeley. Spreading fast because you can design a processor without paying for a licence.',
          children: [
            {
              id: 'rva23',
              name: 'RVA23 Profile',
              year: 2024,
              era: 'modern',
              kind: 'concept',
              summary:
                'The RISC-V profile that fixes which extensions a general purpose application processor must have, with the vector and hypervisor extensions mandatory so operating systems have one target. RISC-V International ratified it on 21 October 2024, and Google made it the baseline for Android on RISC-V.',
            },
            {
              id: 'risc-v-vector',
              name: 'RISC-V Vector Extension',
              year: 2021,
              era: 'modern',
              kind: 'concept',
              summary:
                'The vector instructions of RISC-V, known as RVV. Version 1.0 was ratified by RISC-V International in 2021.',
            },
          ],
        },
      ],
    },
    {
      id: 'amd-line',
      name: 'AMD',
      era: 'modern',
      kind: 'group',
      summary: 'The second source for x86, and then its rival.',
      children: [
        {
          id: 'am386',
          name: 'AMD Am386',
          year: 1991,
          era: 'micro',
          kind: 'processor',
          origin: 'USA',
          summary: 'A compatible 386 that arrived after long litigation, and started price competition.',
          children: [
            {
              id: 'athlon',
              name: 'AMD Athlon',
              year: 1999,
              era: 'modern',
              kind: 'processor',
              origin: 'USA',
              summary:
                'AMD’s own design. It passed 1 GHz before Intel, and desktop leadership changed hands for the first time.',
              children: [
                {
                  id: 'amd64',
                  name: 'AMD64 / Opteron',
                  year: 2003,
                  era: 'modern',
                  kind: 'processor',
                  origin: 'USA',
                  summary:
                    'A 64 bit extension to x86 that still ran old software quickly. Intel eventually adopted it; it is today’s 64 bit PC standard.',
                },
                {
                  id: 'amd-zen',
                  name: 'AMD Zen',
                  year: 2017,
                  era: 'modern',
                  kind: 'processor',
                  origin: 'USA',
                  summary:
                    'AMD’s return to the high end after years of retreat, in Ryzen from March 2017 and Epyc servers from June 2017. From Zen 2 in 2019 the processors were built from chiplets, which made high core counts cheap.',
                  children: [
                    {
                      id: 'amd-instinct-mi300a',
                      name: 'AMD Instinct MI300A',
                      year: 2023,
                      era: 'modern',
                      kind: 'processor',
                      origin: 'USA',
                      summary:
                        'AMD’s first data center APU, announced on 6 December 2023, with 24 Zen 4 CPU cores, CDNA 3 GPU cores and 128 GB of HBM3 in one 3D stacked package. It is the chip El Capitan at Lawrence Livermore is built on.',
                      children: [
                        {
                          id: 'amd-instinct-mi350',
                          name: 'AMD Instinct MI350',
                          year: 2025,
                          era: 'modern',
                          kind: 'processor',
                          origin: 'USA',
                          summary:
                            'AMD’s CDNA 4 data center GPU accelerator series, launched on 12 June 2025 on TSMC’s 3-nanometre process with 288 GB of HBM3E memory and 8 TB/s of bandwidth. Built for AI training and inference, it adds native FP4 and FP6 support in the Instinct line.',
                        },
                      ],
                    },
                    {
                      id: 'amd-zen-6',
                      name: 'AMD Zen 6',
                      year: 2026,
                      era: 'modern',
                      kind: 'processor',
                      summary:
                        'The sixth generation of AMD’s Zen microarchitecture. AMD announced the first chips to use it, the Epyc 9006 server processors codenamed Venice, on 23 July 2026, along with a dense variant of up to 256 cores.',
                    },
                    {
                      id: 'amd-3d-v-cache',
                      name: 'AMD 3D V-Cache',
                      year: 2022,
                      era: 'modern',
                      kind: 'component',
                      origin: 'USA',
                      summary:
                        'A 64 MB slab of cache bonded copper to copper on top of a Zen 3 compute die. The Ryzen 7 5800X3D of 20 April 2022 was the first PC processor with stacked L3 cache.',
                    },
                    {
                      id: 'amd-sev-snp',
                      name: 'AMD SEV-SNP',
                      year: 2021,
                      era: 'modern',
                      kind: 'component',
                      origin: 'USA',
                      summary:
                        'AMD Secure Encrypted Virtualization with Secure Nested Paging, introduced with third generation EPYC Milan processors in March 2021. Building on earlier SEV memory encryption, it adds a hardware-managed Reverse Map Table for memory integrity protection so a compromised hypervisor cannot tamper with or replay guest virtual machine pages.',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
