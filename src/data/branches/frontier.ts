import type { ComputerDatum } from '../types'

/**
 * The high end: supercomputers, graphics hardware that became general purpose
 * compute, machine learning, and quantum machines.
 */
export const frontier: ComputerDatum = {
  id: 'frontier',
  name: 'Supercomputing, Graphics, and AI',
  era: 'modern',
  kind: 'group',
  summary:
    'The high end. From speeding up one processor to running thousands at once, and from there to graphics hardware becoming general purpose compute.',
  children: [
    {
      id: 'supercomputers',
      name: 'Supercomputers',
      era: 'integrated',
      kind: 'group',
      summary: 'The fastest machine of each era, almost always for scientific work.',
      children: [
        {
          id: 'amdahls-law',
          name: "Amdahl's Law",
          year: 1967,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The rule that speeding up part of a task can only help as much as that part is used, so the serial portion of a program caps what more processors can achieve. Gene Amdahl presented it at the AFIPS Spring Joint Computer Conference in 1967.',
        },
        {
          id: 'top500',
          name: 'TOP500',
          year: 1993,
          era: 'micro',
          kind: 'concept',
          summary:
            'A ranking of the 500 most powerful supercomputers by the LINPACK benchmark, published every June and November since 1993. Its lists are the standard record of how high performance computing has grown.',
        },
        {
          id: 'systolic-array',
          name: 'Systolic Array',
          year: 1979,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A grid of simple cells that each compute a partial result and pass data to their neighbours in step. H. T. Kung and Charles Leiserson published it in 1979, and Google’s TPU is built around one.',
        },
        {
          id: 'cdc-6600',
          name: 'CDC 6600',
          year: 1964,
          era: 'integrated',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Seymour Cray’s design, ten times faster than its rivals and the fastest computer in the world for about five years. Offloading I/O to separate peripheral processors starts here.',
          facts: ['Around 3 MFLOPS', 'Generally counted as the first supercomputer'],
          children: [
            {
              id: 'cdc-7600',
              name: 'CDC 7600',
              year: 1969,
              era: 'integrated',
              kind: 'machine',
              origin: 'USA',
              summary: 'A deeper pipeline, and five times the speed.',
              children: [
                {
                  id: 'cray-1',
                  name: 'Cray-1',
                  year: 1976,
                  era: 'micro',
                  kind: 'machine',
                  origin: 'USA',
                  summary:
                    'Built in a horseshoe to shorten its wiring, liquid cooled, and it took vector processing mainstream. 160 MFLOPS.',
                  facts: ['The horseshoe shape reduced wire delay', 'Liquid cooled with Freon'],
                  children: [
                    {
                      id: 'cray-x-mp',
                      name: 'Cray X-MP',
                      year: 1982,
                      era: 'micro',
                      kind: 'machine',
                      origin: 'USA',
                      summary: 'A multiprocessor vector machine, with two and four shared memory processors.',
                      children: [
                        {
                          id: 'cray-2',
                          name: 'Cray-2',
                          year: 1985,
                          era: 'micro',
                          kind: 'machine',
                          origin: 'USA',
                          summary:
                            'Fully immersed in cooling fluid, and at 1.9 GFLOPS the fastest of its day.',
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
          id: 'illiac-iv',
          name: 'ILLIAC IV',
          year: 1972,
          era: 'integrated',
          kind: 'machine',
          origin: 'USA',
          summary:
            'The first large parallel machine, applying one instruction to different data across 64 processors. A difficult project, but it opened the way for parallel computing.',
        },
        {
          id: 'connection-machine',
          name: 'Connection Machine CM-1',
          year: 1985,
          era: 'micro',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Danny Hillis connected 65,536 simple processors in a hypercube. Its black cube with red status lights became an emblem of the era.',
          facts: ['Each processor one bit wide', 'The symbol of massively parallel computing'],
        },
        {
          id: 'beowulf',
          name: 'Beowulf Cluster',
          year: 1994,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Building a supercomputer at NASA out of ordinary PCs on a network. It made high performance computing cheap, and it is the logic of today’s data centres.',
          children: [
            {
              id: 'seti-at-home',
              name: 'SETI@home',
              year: 1999,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A volunteer computing project that let home computers analyse radio telescope data in the search for extraterrestrial intelligence, released to the public on 17 May 1999. It made volunteer computing widely known and later ran on BOINC.',
              children: [
                {
                  id: 'boinc',
                  name: 'BOINC',
                  year: 2002,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Open source software for volunteer computing, built at UC Berkeley’s Space Sciences Laboratory by a team led by David P. Anderson to run SETI@home. Its first version came out on 10 April 2002, and it was reused by projects in medicine, mathematics and climate science.',
                },
                {
                  id: 'folding-at-home',
                  name: 'Folding@home',
                  year: 2000,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A volunteer computing project that simulates how proteins fold and move, launched on 1 October 2000 by Vijay Pande’s lab at Stanford. Interest during the COVID-19 pandemic took it past one exaflop in March 2020, making it the first exaflop computing system.',
                },
              ],
            },
            {
              id: 'infiniband',
              name: 'InfiniBand',
              year: 1999,
              era: 'modern',
              kind: 'network',
              summary:
                'A switched fabric networking standard with very high throughput and very low latency, used to connect the nodes of supercomputers and their storage. It came from the 1999 merger of two competing designs, Future I/O and Next Generation I/O, and from 2014 to June 2016 it was the most used interconnect on the TOP500 list.',
              children: [
                {
                  id: 'co-packaged-optics',
                  name: 'Co-Packaged Optics',
                  year: 2026,
                  era: 'modern',
                  kind: 'component',
                  summary:
                    'Putting optical engines in the same package as a switch chip, so data leaves as light beside the silicon instead of through pluggable modules at the board edge, for half the energy per bit or less. Intel showed a prototype in 2020 and Broadcom the Bailly switch in 2024; Nvidia announced InfiniBand and Ethernet photonics switches in March 2025, and both companies began shipping in 2026.',
                },
              ],
            },
            {
              id: 'lustre',
              name: 'Lustre',
              year: 2003,
              era: 'modern',
              kind: 'concept',
              summary:
                'A parallel distributed file system for Linux clusters, begun by Peter Braam at Carnegie Mellon in 1999 and first used in production in March 2003 at Lawrence Livermore. Since 2005 at least half of the ten fastest supercomputers have run it.',
            },
            {
              id: 'slurm',
              name: 'Slurm',
              year: 2002,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A free job scheduler for Linux clusters that hands out nodes, starts parallel jobs and queues the rest, first released in 2002 and developed mainly at Lawrence Livermore National Laboratory. By November 2021 it ran about 60 percent of the TOP500 supercomputers.',
            },
          ],
        },
        {
          id: 'asci-red',
          name: 'ASCI Red',
          year: 1996,
          era: 'modern',
          kind: 'machine',
          origin: 'USA',
          summary: 'The first machine past a trillion operations per second.',
          children: [
            {
              id: 'earth-simulator',
              name: 'Earth Simulator',
              year: 2002,
              era: 'modern',
              kind: 'machine',
              origin: 'Japan',
              summary:
                'A vector machine built for climate modelling. Its arrival at the top of the list caused serious debate in the US.',
              children: [
                {
                  id: 'blue-gene-l',
                  name: 'IBM Blue Gene/L',
                  year: 2004,
                  era: 'modern',
                  kind: 'machine',
                  origin: 'USA',
                  summary:
                    'Used a large number of low power processors, and made energy efficiency a headline metric.',
                  children: [
                    {
                      id: 'roadrunner',
                      name: 'IBM Roadrunner',
                      year: 2008,
                      era: 'modern',
                      kind: 'machine',
                      origin: 'USA',
                      summary:
                        'The first machine past a petaflop, a hybrid design pairing Opteron and Cell processors.',
                      children: [
                        {
                          id: 'fugaku',
                          name: 'Fugaku',
                          year: 2020,
                          era: 'modern',
                          kind: 'machine',
                          origin: 'Japan',
                          summary:
                            'Built from ARM based A64FX processors, and ARM’s arrival at the top of supercomputing.',
                          children: [
                            {
                              id: 'frontier-machine',
                              name: 'Frontier',
                              year: 2022,
                              era: 'modern',
                              kind: 'machine',
                              origin: 'USA',
                              summary:
                                'The first machine officially past an exaflop, built from AMD processors and accelerators.',
                              facts: ['10^18 floating point operations per second'],
                              children: [
                                {
                                  id: 'el-capitan',
                                  name: 'El Capitan',
                                  year: 2024,
                                  era: 'modern',
                                  kind: 'machine',
                                  origin: 'USA',
                                  summary:
                                    'An HPE Cray machine at Lawrence Livermore built on AMD processors, verified at 1.742 exaflops in November 2024. It displaced Frontier and stayed the fastest computer in the world until June 2026.',
                                },
                                {
                                  id: 'aurora-supercomputer',
                                  name: 'Aurora',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'machine',
                                  origin: 'USA',
                                  summary:
                                    'The exascale machine Intel and Cray designed for Argonne National Laboratory, announced in 2015 and fully installed on 22 June 2023 after years of delays. In May 2024 it became the second system on the Top500 past an exaflop, at 1.012 exaflops.',
                                },
                              ],
                            },
                            {
                              id: 'lineshine',
                              name: 'LineShine',
                              year: 2026,
                              era: 'modern',
                              kind: 'machine',
                              origin: 'China',
                              summary:
                                'A system at the National Supercomputing Center in Shenzhen that debuted at number one on the June 2026 TOP500 list at 2.198 exaflops. The first machine past two exaflops on CPUs alone, with no accelerators.',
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
          id: 'jupiter',
          name: 'JUPITER',
          year: 2025,
          era: 'modern',
          kind: 'machine',
          origin: 'Germany',
          summary:
            'Europe’s first exascale supercomputer, inaugurated at Forschungszentrum Jülich in September 2025. Its booster, built by Eviden, holds about 24,000 NVIDIA GH200 Grace Hopper superchips.',
        },
        {
          id: 'openmp',
          name: 'OpenMP',
          year: 1997,
          era: 'modern',
          kind: 'concept',
          summary:
            'A standard set of compiler directives, library routines and environment variables for shared memory parallel programming in C, C++ and Fortran. Its review board of hardware and software vendors published the first specification, for Fortran, in October 1997. On clusters it is often paired with MPI, OpenMP inside each node and MPI between them.',
        },
        {
          id: 'mpi',
          name: 'Message Passing Interface',
          year: 1994,
          era: 'modern',
          kind: 'concept',
          summary:
            'A portable standard for programs spread over many processors that cooperate by sending each other messages. Version 1.0 came out of the MPI Forum in June 1994, and most supercomputer codes still use it.',
        },
        {
          id: 'htcondor',
          name: 'HTCondor',
          year: 1988,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Software for high throughput computing from the University of Wisconsin-Madison that runs batch jobs on dedicated clusters and on idle desktop computers, a practice called cycle scavenging. Development began in 1988 under the name Condor, renamed in 2012 after a trademark lawsuit.',
        },
        {
          id: 'pvm',
          name: 'Parallel Virtual Machine',
          year: 1989,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Software that lets a network of different computers act as one parallel machine. The first version was written at Oak Ridge National Laboratory in 1989 and the University of Tennessee released version 2 in March 1991; from the mid-1990s MPI largely replaced it.',
        },
      ],
    },
    {
      id: 'graphics',
      name: 'Graphics Hardware',
      era: 'modern',
      kind: 'group',
      summary: 'Hardware built to draw triangles turning into general purpose compute.',
      children: [
        {
          id: 'bresenham-line-algorithm',
          name: "Bresenham's Line Algorithm",
          year: 1962,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A way to draw a straight line on a grid of pixels using only integer addition, subtraction and bit shifts. Jack Bresenham developed it at IBM in San Jose in 1962 for a Calcomp plotter, and it still runs in plotters and graphics chips.',
        },
        {
          id: 'sketchpad',
          name: 'Sketchpad',
          year: 1963,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Ivan Sutherland’s program for drawing on a screen with a light pen and declaring constraints. The start of computer graphics and CAD.',
          children: [
            {
              id: 'sword-of-damocles',
              name: 'The Sword of Damocles',
              year: 1968,
              era: 'integrated',
              kind: 'device',
              origin: 'USA',
              summary:
                'Ivan Sutherland’s head mounted display, hung from the ceiling on a tracking arm, and the first working augmented or virtual reality system. The nickname was a joke about the arm; he called it simply the head-mounted display.',
              children: [
                {
                  id: 'oculus-rift',
                  name: 'Oculus Rift',
                  year: 2013,
                  era: 'modern',
                  kind: 'device',
                  summary:
                    'Palmer Luckey’s low cost virtual reality headset, shipped to developers as DK1 in March 2013, with the consumer version following in 2016. It restarted consumer VR.',
                  children: [
                    {
                      id: 'openxr',
                      name: 'OpenXR',
                      year: 2019,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'The Khronos Group’s open, royalty free standard for talking to virtual and augmented reality headsets. Announced in 2017, it reached version 1.0 at SIGGRAPH on 29 July 2019.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'gouraud-shading',
              name: 'Gouraud Shading',
              year: 1971,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Smooth shading for polygon meshes that computes lighting at each corner of a triangle and linearly blends the colours across its pixels. Henri Gouraud published it in 1971 at the University of Utah.',
              children: [
                {
                  id: 'phong-shading',
                  name: 'Phong Shading',
                  year: 1973,
                  era: 'micro',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Shading that linearly interpolates surface normals across a polygon and computes lighting at each pixel, capturing small specular highlights that Gouraud shading misses. Bui Tuong Phong developed it with his reflection model at the University of Utah in his 1973 PhD dissertation.',
                },
              ],
            },
            {
              id: 'z-buffering',
              name: 'Z-buffering',
              year: 1974,
              era: 'micro',
              kind: 'concept',
              summary:
                'A depth buffer that stores the distance of the nearest surface at every pixel so hidden fragments are discarded. Wolfgang Straßer described it in his 1974 PhD thesis months before Edwin Catmull, to whom it is most often credited, and nearly every 3D renderer uses it.',
            },
            {
              id: 'texture-mapping',
              name: 'Texture Mapping',
              year: 1974,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Projecting a 2D image onto the surface of a 3D model to add visual detail without extra polygons. Edwin Catmull pioneered the technique in his 1974 doctoral thesis at the University of Utah.',
            },
          ],
        },
        {
          id: 'voodoo',
          name: '3dfx Voodoo',
          year: 1996,
          era: 'modern',
          kind: 'component',
          origin: 'USA',
          summary:
            'The card that made 3D acceleration cheap on the PC, moving games from software to hardware texturing.',
        },
        {
          id: 'geforce-256',
          name: 'NVIDIA GeForce 256',
          year: 1999,
          era: 'modern',
          kind: 'component',
          origin: 'USA',
          summary:
            'Moved transform and lighting onto the card as well, and the term GPU stuck with the product.',
          children: [
            {
              id: 'geforce-8800',
              name: 'NVIDIA GeForce 8800',
              year: 2006,
              era: 'modern',
              kind: 'component',
              origin: 'USA',
              summary:
                'A unified shader architecture. For the first time a graphics card resembled a general purpose parallel processor.',
              children: [
                {
                  id: 'cuda',
                  name: 'CUDA',
                  year: 2007,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A platform for programming the GPU in a C-like language. Scientific computing and then deep learning were built on it.',
                  children: [
                    {
                      id: 'nvidia-v100',
                      name: 'NVIDIA V100',
                      year: 2017,
                      era: 'modern',
                      kind: 'component',
                      origin: 'USA',
                      summary:
                        'Dedicated tensor cores for matrix multiplication, and the first generation designed for AI training.',
                      children: [
                        {
                          id: 'nvidia-a100',
                          name: 'NVIDIA A100',
                          year: 2020,
                          era: 'modern',
                          kind: 'component',
                          origin: 'USA',
                          summary: 'Became the standard hardware for training large models.',
                          children: [
                            {
                              id: 'nvidia-h100',
                              name: 'NVIDIA H100',
                              year: 2022,
                              era: 'modern',
                              kind: 'component',
                              origin: 'USA',
                              summary:
                                'An accelerator specialised for transformer models, and the workhorse of the large language model era.',
                              children: [
                                {
                                  id: 'nvidia-blackwell',
                                  name: 'NVIDIA Blackwell',
                                  year: 2024,
                                  era: 'modern',
                                  kind: 'component',
                                  origin: 'USA',
                                  summary:
                                    'The architecture after Hopper, announced at GTC in March 2024 and named after the statistician David Blackwell. The next generation of hardware for training large models.',
                                  children: [
                                    {
                                      id: 'nvidia-rubin',
                                      name: 'NVIDIA Rubin',
                                      year: 2026,
                                      era: 'modern',
                                      kind: 'component',
                                      summary:
                                        "NVIDIA's data center GPU and CPU platform succeeding Blackwell, pairing HBM4 Rubin GPUs with the Vera CPU for rack scale AI systems. Unveiled at Computex in 2024 and named after astronomer Vera Rubin, it entered volume production and customer shipments in 2026.",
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
                      id: 'opencl',
                      name: 'OpenCL',
                      year: 2009,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An open standard for programs that run across CPUs, GPUs and other accelerators from any vendor. Apple wrote the initial proposal, the Khronos Group approved version 1.0 in December 2008, and it first shipped with Mac OS X Snow Leopard in August 2009.',
                      children: [
                        {
                          id: 'sycl',
                          name: 'SYCL',
                          year: 2015,
                          era: 'modern',
                          kind: 'language',
                          summary:
                            'A Khronos standard for writing code for CPUs, GPUs and other accelerators in a single source file of standard C++. Announced in 2014, its final 1.2 specification was released on 11 May 2015.',
                        },
                      ],
                    },
                    {
                      id: 'nvlink',
                      name: 'NVLink',
                      year: 2016,
                      era: 'modern',
                      kind: 'component',
                      summary:
                        'Nvidia’s short range link between GPUs, and between GPUs and CPUs. Unlike PCI Express, one device can use several links and form a mesh instead of going through a hub. Announced in March 2014 and first built into the Pascal P100 in 2016; since 2018 a switch lets many GPUs share it.',
                      children: [
                        {
                          id: 'ualink',
                          name: 'UALink',
                          year: 2025,
                          era: 'modern',
                          kind: 'component',
                          summary:
                            'An open scale-up interconnect specification for linking up to 1,024 AI accelerators and switches in a pod, released as UALink 200G 1.0 on 8 April 2025. Backed by AMD, Intel, Google, Microsoft, Meta, AWS and Apple, it offers a vendor-neutral alternative to proprietary links such as NVLink.',
                        },
                      ],
                    },
                    {
                      id: 'halide',
                      name: 'Halide',
                      year: 2012,
                      era: 'modern',
                      kind: 'language',
                      origin: 'USA',
                      summary:
                        'A language embedded in C++ for image processing that keeps what a pipeline computes apart from how it is scheduled across cores, vectors and GPUs. MIT announced it in 2012 and released it in 2013.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'tpu',
          name: 'Google TPU',
          year: 2016,
          era: 'modern',
          kind: 'component',
          origin: 'USA',
          summary:
            'A chip designed for nothing but neural network arithmetic: giving up generality to buy efficiency.',
          children: [
            {
              id: 'aws-trainium',
              name: 'AWS Trainium',
              year: 2020,
              era: 'modern',
              kind: 'processor',
              origin: 'USA',
              summary:
                'Amazon’s own chip for training machine learning models, designed by its Annapurna Labs division and announced in December 2020. EC2 Trn1 instances with up to 16 of the chips followed in October 2022.',
            },
            {
              id: 'google-ironwood',
              name: 'Google Ironwood',
              year: 2025,
              era: 'modern',
              kind: 'component',
              summary:
                "Google's seventh generation Tensor Processing Unit, unveiled in April 2025 as its first TPU built specifically for large scale AI inference. Ironwood pods link up to 9,216 liquid cooled chips delivering 42.5 exaflops of FP8 compute.",
            },
            {
              id: 'azure-maia',
              name: 'Microsoft Azure Maia',
              year: 2024,
              era: 'modern',
              kind: 'processor',
              summary:
                "Microsoft's custom AI accelerator silicon for Azure data centers, beginning with the Maia 100 unveiled in November 2023 and deployed in 2024. The follow up Maia 200 inference accelerator launched in January 2026 on a 3 nm process with HBM3e memory.",
            },
            {
              id: 'groq-lpu',
              name: 'Groq LPU',
              year: 2016,
              era: 'modern',
              kind: 'processor',
              origin: 'USA',
              summary:
                'An inference chip from Groq, which former Google engineers led by Jonathan Ross, one of the TPU’s designers, founded in 2016. It began as the Tensor Streaming Processor and was renamed the Language Processing Unit; in December 2025 Nvidia agreed to license the technology.',
            },
            {
              id: 'cerebras-wse',
              name: 'Cerebras Wafer Scale Engine',
              year: 2019,
              era: 'modern',
              kind: 'processor',
              origin: 'USA',
              summary:
                'An AI processor that takes up an entire silicon wafer. Cerebras, founded in 2015, announced the first generation and its CS-1 system in August 2019.',
            },
          ],
        },
        {
          id: 'ray-tracing',
          name: 'Ray Tracing',
          year: 1968,
          era: 'integrated',
          kind: 'concept',
          summary:
            'Making an image by modelling the paths light takes through a scene. Arthur Appel published the first use of a computer to trace rays for shaded pictures in 1968, and since 2018 graphics cards accelerate it in real time.',
          children: [
            {
              id: 'dlss',
              name: 'Deep Learning Super Sampling',
              year: 2019,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Nvidia renders a game at a lower resolution and lets a neural network on the GPU infer a sharper, larger frame, which bought back the speed that ray tracing costs. It first shipped in early 2019 in Final Fantasy XV, 3DMark Port Royal, Battlefield V and Metro Exodus.',
            },
            {
              id: 'rendering-equation',
              name: 'Rendering Equation',
              year: 1986,
              era: 'personal',
              kind: 'concept',
              summary:
                'An integral equation that says the light leaving a point is the light it emits plus the light it reflects. David Immel and colleagues and, independently, James Kajiya brought it into computer graphics in 1986, and physically based rendering rests on it.',
            },
          ],
        },
      ],
    },
    {
      id: 'ai',
      name: 'Artificial Intelligence',
      era: 'modern',
      kind: 'group',
      summary: 'Seventy years of moving from writing rules to learning from data.',
      children: [
        {
          id: 'turing-test',
          name: 'Turing Test',
          year: 1950,
          era: 'theory',
          kind: 'concept',
          origin: 'England',
          summary:
            'Turing\'s imitation game from "Computing Machinery and Intelligence" in Mind, October 1950. It swapped the question of whether machines can think for whether a judge can tell a machine from a person in conversation.',
          children: [
            {
              id: 'eliza',
              name: 'ELIZA',
              year: 1966,
              era: 'integrated',
              kind: 'concept',
              origin: 'USA',
              summary:
                "An early chatbot Joseph Weizenbaum wrote at MIT, best known for its DOCTOR script, a therapist that reflected the user's words back. People who knew it was a program still confided in it, which became known as the ELIZA effect.",
            },
          ],
        },
        {
          id: 'dartmouth-workshop',
          name: 'Dartmouth Workshop',
          year: 1956,
          era: 'transistor',
          kind: 'concept',
          origin: 'USA',
          summary:
            'The meeting where the term "artificial intelligence" appeared. The field was planned as a summer project.',
          children: [
            {
              id: 'q-learning',
              name: 'Q-learning',
              year: 1989,
              era: 'micro',
              kind: 'concept',
              summary:
                'A reinforcement learning method in which an agent learns the value of each action in each state from trial and reward, with no model of its world. Chris Watkins introduced it in 1989, and in 2014 DeepMind combined it with deep networks to play Atari games.',
            },
          ],
        },
        {
          id: 'perceptron',
          name: 'Perceptron',
          year: 1958,
          era: 'transistor',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Frank Rosenblatt’s single layer network that learned its weights from data. Demonstrating its limits stalled the field for years.',
          children: [
            {
              id: 'neocognitron',
              name: 'Neocognitron',
              year: 1979,
              era: 'micro',
              kind: 'concept',
              summary:
                'A layered neural network that Kunihiko Fukushima proposed in 1979 as an improvement on his 1975 Cognitron, with alternating layers of simple and complex cells modelled on Hubel and Wiesel’s visual cortex. It learned its filters without a teacher, and its layout prefigured convolutional networks such as LeNet.',
            },
            {
              id: 'backpropagation',
              name: 'Backpropagation',
              year: 1986,
              era: 'micro',
              kind: 'concept',
              summary:
                'The method that made multilayer networks trainable came into wide use, and put neural networks back on the agenda.',
              children: [
                {
                  id: 'mnist',
                  name: 'MNIST',
                  year: 1994,
                  era: 'micro',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A set of 70,000 handwritten digits remixed from two NIST collections and normalised to 28 by 28 pixels, put together at Bell Labs before the summer of 1994. Yann LeCun, Corinna Cortes and Christopher Burges kept it, and it became the default first benchmark of machine learning.',
                },
                {
                  id: 'adam-optimizer',
                  name: 'Adam',
                  year: 2014,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'An optimiser that keeps running averages of each weight’s gradient and squared gradient and sets a step size for every parameter from them. Diederik Kingma and Jimmy Ba published it in December 2014, and Adam and its variants became the usual way to train deep networks.',
                },
                {
                  id: 'td-gammon',
                  name: 'TD-Gammon',
                  year: 1991,
                  era: 'micro',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A backgammon program by Gerald Tesauro at IBM Research, a neural network trained by temporal difference learning on games against itself. Version 1.0 played experts in late 1991; by 1993 it played just below the best humans, and experts adopted some of its unusual opening moves.',
                },
                {
                  id: 'mixture-of-experts',
                  name: 'Mixture of Experts',
                  year: 1991,
                  era: 'micro',
                  kind: 'concept',
                  summary:
                    'A network split into expert subnetworks with a gate that learns which experts should handle each input, described by Jacobs, Jordan, Nowlan and Hinton in 1991. Large language models such as DeepSeek’s now use sparse versions of it to run only part of the network per token.',
                },
                {
                  id: 'lstm',
                  name: 'LSTM',
                  year: 1997,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'Sepp Hochreiter and Jürgen Schmidhuber’s recurrent network with gated memory cells, published in Neural Computation in 1997. It carries information across thousands of steps, and ran speech recognition and machine translation until transformers took over.',
                  children: [
                    {
                      id: 'seq2seq',
                      name: 'Seq2seq',
                      year: 2014,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'An encoder and decoder pair of recurrent networks that turns one sequence into another, posted by Ilya Sutskever, Oriol Vinyals and Quoc Le of Google in September 2014. It let Google rebuild Translate around neural networks in 2016, and the attention added to it led to the Transformer.',
                    },
                  ],
                },
                {
                  id: 'lenet',
                  name: 'LeNet-5',
                  year: 1998,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Yann LeCun’s convolutional network, reading handwritten digits on bank cheques in production.',
                  children: [
                    {
                      id: 'alexnet',
                      name: 'AlexNet',
                      year: 2012,
                      era: 'modern',
                      kind: 'concept',
                      origin: 'Canada',
                      summary:
                        'A deep convolutional network trained on GPUs won the image recognition contest by a wide margin, and started the deep learning wave.',
                      children: [
                        {
                          id: 'wavenet',
                          name: 'WaveNet',
                          year: 2016,
                          era: 'modern',
                          kind: 'concept',
                          origin: 'UK',
                          summary:
                            'A DeepMind network that generates raw audio one sample at a time, described in a paper of September 2016. It made synthetic speech sound far more human than earlier text to speech systems and can model music as well.',
                        },
                        {
                          id: 'transformer',
                          name: 'Transformer',
                          year: 2017,
                          era: 'modern',
                          kind: 'concept',
                          origin: 'USA',
                          summary:
                            'An architecture based only on attention. Dropping sequential processing made it parallelisable, which opened the door to scale.',
                          facts: ['The common basis of today’s large language models'],
                          children: [
                            {
                              id: 'lora',
                              name: 'LoRA',
                              year: 2021,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'Low-Rank Adaptation, a Microsoft method from June 2021 that fine-tunes a large model by training small low-rank matrices beside its frozen weights. On GPT-3 it cut the trainable parameters about ten thousand times, which made adapting big models cheap.',
                            },
                            {
                              id: 'speculative-decoding',
                              name: 'Speculative Decoding',
                              year: 2022,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'A small draft model guesses several tokens ahead and the large model checks them all in one pass, keeping only what it would have produced itself. Yaniv Leviathan, Matan Kalman and Yossi Matias at Google posted it in November 2022; the output is unchanged and arrives two to three times sooner.',
                            },
                            {
                              id: 'vision-transformer',
                              name: 'Vision Transformer',
                              year: 2020,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'A Transformer that reads an image as a sequence of 16 by 16 pixel patches instead of words, introduced by a Google team in the October 2020 paper An Image is Worth 16x16 Words. It ended the dominance of convolutional networks in image classification.',
                              children: [
                                {
                                  id: 'segment-anything',
                                  name: 'Segment Anything',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'Meta’s promptable segmentation model, released openly in April 2023 with a dataset of over 1.1 billion masks. Given a click or a box it cuts out an object; SAM 2 in 2024 added video and SAM 3 in 2025 text prompts.',
                                },
                                {
                                  id: 'v-jepa',
                                  name: 'V-JEPA',
                                  year: 2024,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'Meta AI’s Video Joint-Embedding Predictive Architecture, introduced in February 2024 as a self-supervised video model that predicts masked regions in abstract feature space rather than pixel space. V-JEPA 2 followed in June 2025, scaling to over a million hours of video for physical reasoning and robot planning.',
                                },
                              ],
                            },
                            {
                              id: 'clip',
                              name: 'CLIP',
                              year: 2021,
                              era: 'modern',
                              kind: 'concept',
                              origin: 'USA',
                              summary:
                                'OpenAI trained an image encoder and a text encoder together on pictures and their captions, so both land in one shared space. Posted in February 2021, it became the piece that lets text steer image generators and lets search match words to pictures.',
                            },
                            {
                              id: 'mamba',
                              name: 'Mamba',
                              year: 2023,
                              era: 'modern',
                              kind: 'concept',
                              origin: 'USA',
                              summary:
                                'A sequence model built on selective state spaces by Albert Gu and Tri Dao, posted in December 2023. It drops attention, scales linearly with sequence length, and its 3 billion parameter version matched Transformers twice its size.',
                              children: [
                                {
                                  id: 'evo-2',
                                  name: 'Evo 2',
                                  year: 2025,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'An open-source genomic foundation model released on 19 February 2025 by the Arc Institute and NVIDIA with collaborators from Stanford, UC Berkeley and UCSF, trained on more than 9.3 trillion nucleotides across all domains of life. Built on the StripedHyena 2 architecture, it models DNA sequences up to one million base pairs at single-nucleotide resolution for mutation prediction and sequence design.',
                                },
                              ],
                            },
                            {
                              id: 'llm',
                              name: 'Large Language Models',
                              year: 2020,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'Capability rising predictably with model and data size, and text generation becoming an everyday tool.',
                              children: [
                                {
                                  id: 'neural-scaling-laws',
                                  name: 'Neural Scaling Laws',
                                  year: 2020,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'The finding, posted in January 2020, that a language model’s loss falls as a smooth power law of its size, its data and its training compute. DeepMind’s 2022 Chinchilla paper revised the recipe toward more data per parameter, and the two shaped how large models since have been budgeted.',
                                },
                                {
                                  id: 'chatgpt',
                                  name: 'ChatGPT',
                                  year: 2022,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'A chatbot on OpenAI’s GPT models that reached 100 million monthly users two months after launch. It turned language models from a research topic into something everyone tried, and started the investment boom that followed.',
                                },
                                {
                                  id: 'github-copilot',
                                  name: 'GitHub Copilot',
                                  year: 2021,
                                  era: 'modern',
                                  kind: 'component',
                                  origin: 'USA',
                                  summary:
                                    'Code completion from a language model, inside the editor, announced by GitHub and OpenAI in June 2021. The first widely used tool to put a model into everyday programming.',
                                },
                                {
                                  id: 'openai-o1',
                                  name: 'OpenAI o1',
                                  year: 2024,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'The first of OpenAI’s reasoning models, which spend time thinking before they answer. Spending more compute at answer time, not only at training time, became a standard technique after it.',
                                  children: [
                                    {
                                      id: 'deepseek-r1',
                                      name: 'DeepSeek-R1',
                                      year: 2025,
                                      era: 'modern',
                                      kind: 'concept',
                                      origin: 'China',
                                      summary:
                                        'An open weight reasoning model trained largely with reinforcement learning, released by the Chinese lab DeepSeek in January 2025. It performed comparably to OpenAI o1 on reasoning tasks and became the most downloaded free app on the US App Store within a week.',
                                    },
                                  ],
                                },
                                {
                                  id: 'model-context-protocol',
                                  name: 'Model Context Protocol',
                                  year: 2024,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'An open standard from Anthropic for connecting models to tools and data through one protocol instead of a custom connector for each. OpenAI and Google DeepMind adopted it, and in December 2025 it was given to a fund under the Linux Foundation.',
                                },
                                {
                                  id: 'llama',
                                  name: 'Llama',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'Meta’s family of large language models with downloadable weights, first offered to researchers in February 2023 and later under licenses that allow commercial use. It started the open weight model ecosystem.',
                                  children: [
                                    {
                                      id: 'llama-cpp',
                                      name: 'llama.cpp',
                                      year: 2023,
                                      era: 'modern',
                                      kind: 'language',
                                      summary:
                                        'An open source library by Georgi Gerganov for running large language models on ordinary hardware, first released on 10 March 2023. Its GGUF file format followed in August 2023, and it is the core of most local inference tools, Ollama and LM Studio among them.',
                                    },
                                  ],
                                },
                                {
                                  id: 'grok',
                                  name: 'Grok',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'A chatbot and family of large language models first released in November 2023 and built into the X social network. The Grok-1 weights were published openly in 2024.',
                                },
                                {
                                  id: 'claude',
                                  name: 'Claude',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'Anthropic’s family of large language models, first released on 14 March 2023 and trained against a written constitution. It is also used heavily for writing software, through agentic coding tools.',
                                  children: [
                                    {
                                      id: 'claude-code',
                                      name: 'Claude Code',
                                      year: 2025,
                                      era: 'modern',
                                      kind: 'concept',
                                      origin: 'USA',
                                      summary:
                                        'Anthropic’s terminal-based agentic coding tool, introduced as a research preview on 24 February 2025 alongside Claude 3.7 Sonnet and made generally available on 22 May 2025 with Claude 4. It inspects repositories, edits files and runs shell commands directly from the command line.',
                                    },
                                  ],
                                },
                                {
                                  id: 'gemini',
                                  name: 'Gemini',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  children: [
                                    {
                                      id: 'alphaevolve',
                                      name: 'AlphaEvolve',
                                      year: 2025,
                                      era: 'modern',
                                      kind: 'concept',
                                      origin: 'England',
                                      summary:
                                        'A Google DeepMind coding agent, unveiled in May 2025, that pairs Gemini models with an evolutionary search to write and improve algorithms. Among its results was a way to multiply 4 by 4 complex matrices with 48 scalar multiplications, beating Strassen’s 1969 algorithm in that setting.',
                                    },
                                  ],
                                  summary:
                                    'Google DeepMind’s multimodal model family, announced on 6 December 2023 as the successor to PaLM 2. It was built to take text, images, audio and video from the start.',
                                },
                                {
                                  id: 'qwen',
                                  name: 'Qwen',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'China',
                                  summary:
                                    'Alibaba Cloud’s family of mostly open weight language models, first released as a beta in April 2023. Permissive licences and small sizes made it a common base for fine tuned models.',
                                },
                                {
                                  id: 'rlhf',
                                  name: 'Reinforcement Learning from Human Feedback',
                                  year: 2017,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'Train a reward model on what people prefer, then optimise an agent against it. A 2017 paper from OpenAI and DeepMind trained Atari agents from human preferences this way, and the same idea was later used to teach language models to follow instructions.',
                                  children: [
                                    {
                                      id: 'grpo',
                                      name: 'Group Relative Policy Optimization (GRPO)',
                                      year: 2024,
                                      era: 'modern',
                                      kind: 'concept',
                                      origin: 'China',
                                      summary:
                                        'A reinforcement learning algorithm introduced by Zhihong Shao and DeepSeek-AI researchers in February 2024 in the DeepSeekMath paper as a memory-saving variant of Proximal Policy Optimization. Instead of training a separate value model as a critic, it estimates the baseline from the average reward of a group of sampled outputs, and was later used to train DeepSeek-R1.',
                                    },
                                  ],
                                },
                                {
                                  id: 'gpt-3',
                                  name: 'GPT-3',
                                  year: 2020,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'A 175 billion parameter decoder-only transformer from OpenAI, described in a May 2020 preprint by 31 of its researchers. It showed strong few-shot learning, doing new tasks from a handful of examples in the prompt.',
                                  children: [
                                    {
                                      id: 'gpt-4',
                                      name: 'GPT-4',
                                      year: 2023,
                                      era: 'modern',
                                      kind: 'concept',
                                      origin: 'USA',
                                      summary:
                                        'OpenAI’s fourth GPT model, released in ChatGPT in March 2023 after an early version went into Bing Chat in February. OpenAI kept its size and technical details to itself, and a version called GPT-4V could also read images.',
                                      children: [
                                        {
                                          id: 'gpt-5',
                                          name: 'GPT-5',
                                          year: 2025,
                                          era: 'modern',
                                          kind: 'concept',
                                          origin: 'USA',
                                          summary:
                                            'OpenAI’s fifth GPT model, multimodal, launched on 7 August 2025 in ChatGPT, Microsoft Copilot and the OpenAI API.',
                                        },
                                      ],
                                    },
                                    {
                                      id: 'dall-e',
                                      name: 'DALL-E',
                                      year: 2021,
                                      era: 'modern',
                                      kind: 'concept',
                                      summary:
                                        'OpenAI’s text to image model, revealed in a blog post on 5 January 2021. It used a version of GPT-3 modified to generate pictures from a written prompt, and was followed by DALL-E 2 a year later.',
                                    },
                                  ],
                                },
                                {
                                  id: 'langchain',
                                  name: 'LangChain',
                                  year: 2022,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'A framework for Python and JavaScript that wires large language models into applications, for document analysis, chatbots and code analysis. Harrison Chase launched it as an open source project in October 2022, while working at the startup Robust Intelligence.',
                                },
                                {
                                  id: 'gpt-2',
                                  name: 'GPT-2',
                                  year: 2019,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'OpenAI’s second GPT model, a direct scale up of the first with ten times the parameters and data, trained on 8 million web pages. It was released in stages through 2019, ending with the full 1.5 billion parameter model in November.',
                                },
                                {
                                  id: 'mistral-ai',
                                  name: 'Mistral AI',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'France',
                                  summary:
                                    'A Paris company founded in April 2023 by Arthur Mensch, formerly of Google DeepMind, and Guillaume Lample and Timothée Lacroix, formerly of Meta. It releases many of its models with open weights and is the main beneficiary of Europe’s push for AI of its own.',
                                },
                                {
                                  id: 'retrieval-augmented-generation',
                                  name: 'Retrieval-Augmented Generation',
                                  year: 2020,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'A language model first looks up documents and then answers from them, so it can use private or newer facts than it was trained on. The term comes from a May 2020 paper by Patrick Lewis and colleagues at Facebook AI Research.',
                                },
                                {
                                  id: 'chain-of-thought',
                                  name: 'Chain-of-Thought Prompting',
                                  year: 2022,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'Asking a large model to write out its intermediate steps before the answer, which made it much better at arithmetic and reasoning problems. Described in a January 2022 paper from Google, the idea was later built into reasoning models.',
                                },
                                {
                                  id: 'vllm',
                                  name: 'vLLM and PagedAttention',
                                  year: 2023,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'A serving engine that stores a model’s attention cache in fixed size pages, an idea borrowed from virtual memory in operating systems, so far more requests fit on one GPU. The paper from Berkeley appeared in September 2023.',
                                  children: [
                                    {
                                      id: 'sglang',
                                      name: 'SGLang',
                                      year: 2024,
                                      era: 'modern',
                                      kind: 'concept',
                                      summary:
                                        'A serving runtime and structured generation language for large language models from LMSYS, described in a December 2023 paper and released on GitHub in January 2024. Its RadixAttention scheduler reuses prefix key-value caches across requests in a radix tree.',
                                    },
                                  ],
                                },
                                {
                                  id: 'agent2agent',
                                  name: 'Agent2Agent',
                                  year: 2025,
                                  era: 'modern',
                                  kind: 'concept',
                                  origin: 'USA',
                                  summary:
                                    'An open protocol for AI agents from different vendors to find each other, exchange messages and share tasks. Google announced it in April 2025 and handed it to the Linux Foundation that June. It complements the Model Context Protocol, which connects an agent to tools rather than to other agents.',
                                },
                              ],
                            },
                            {
                              id: 'whisper',
                              name: 'Whisper',
                              year: 2022,
                              era: 'modern',
                              kind: 'concept',
                              origin: 'USA',
                              summary:
                                'OpenAI’s speech recognition and transcription model, released as open source in September 2022. An encoder-decoder transformer that transcribes many languages and translates several of them into English.',
                            },
                            {
                              id: 'flashattention',
                              name: 'FlashAttention',
                              year: 2022,
                              era: 'modern',
                              kind: 'concept',
                              origin: 'USA',
                              summary:
                                'An exact attention algorithm that works in small tiles held in fast on-chip GPU memory instead of writing the whole attention matrix out. Published by Tri Dao and colleagues at Stanford in May 2022, it made long contexts much cheaper and became standard in training and serving.',
                            },
                            {
                              id: 'bert',
                              name: 'BERT',
                              year: 2018,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'A language model that Google researchers introduced in October 2018. It used only the encoder half of the transformer, learned by predicting masked words, and became the usual starting point for language understanding tasks.',
                            },
                          ],
                        },
                        {
                          id: 'tensorflow',
                          name: 'TensorFlow',
                          year: 2015,
                          era: 'modern',
                          kind: 'concept',
                          origin: 'USA',
                          summary:
                            'Google Brain’s machine learning library, released as open source in November 2015 as the successor to its internal DistBelief system. It put large scale neural network training in everyone’s hands.',
                          children: [
                            {
                              id: 'keras',
                              name: 'Keras',
                              year: 2015,
                              era: 'modern',
                              kind: 'language',
                              summary:
                                'A high level Python interface for neural networks by François Chollet, first released on 27 March 2015. It once ran on Theano and other backends, was then built into TensorFlow, and Keras 3 runs on JAX, TensorFlow or PyTorch.',
                            },
                          ],
                        },
                        {
                          id: 'resnet',
                          name: 'ResNet',
                          year: 2015,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'Residual connections, which add a layer’s input back to its output, let networks hundreds of layers deep train, and won ImageNet in 2015. The same skip connection sits inside every transformer.',
                        },
                        {
                          id: 'pytorch',
                          name: 'PyTorch',
                          year: 2016,
                          era: 'modern',
                          kind: 'concept',
                          origin: 'USA',
                          summary:
                            'A deep learning library for Python from Facebook’s AI lab, now Meta’s, built around eager tensors and automatic differentiation and first released in September 2016. It became the default framework for research and for most large language models.',
                          children: [
                            {
                              id: 'onnx',
                              name: 'ONNX',
                              year: 2017,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'An open format for machine learning models, so a model trained in one framework such as PyTorch or TensorFlow can be exported and run elsewhere. The PyTorch team at Facebook built it as Toffee; it was renamed and announced with Microsoft in September 2017, and joined Linux Foundation AI in November 2019.',
                            },
                            {
                              id: 'safetensors',
                              name: 'Safetensors',
                              year: 2022,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'A tensor serialization format created by Nicolas Patry at Hugging Face in September 2022 to replace Python pickle files for storing model weights. It avoids arbitrary code execution on load and supports fast zero-copy reads across frameworks.',
                            },
                            {
                              id: 'apple-mlx',
                              name: 'Apple MLX',
                              year: 2023,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'An open-source array framework for machine learning on Apple silicon, released by Apple Machine Learning Research in December 2023. Its unified memory model lets operations run on CPU and GPU without copying arrays, with Python, C++, C and Swift interfaces.',
                            },
                          ],
                        },
                        {
                          id: 'nerf',
                          name: 'Neural Radiance Field',
                          year: 2020,
                          era: 'modern',
                          kind: 'concept',
                          summary:
                            'A neural network that learns a three-dimensional scene from ordinary two-dimensional photos and can then render it from new viewpoints. The original paper appeared in 2020 and many variants have followed.',
                          children: [
                            {
                              id: 'gaussian-splatting',
                              name: '3D Gaussian Splatting',
                              year: 2023,
                              era: 'modern',
                              kind: 'concept',
                              summary:
                                'A radiance field method that turns a set of photos into a three-dimensional scene and renders it in real time. Splatting dates from Lee Westover’s work in the early 1990s, and Bernhard Kerbl and Georgios Kopanas at Inria proposed the 3D Gaussian version in 2023.',
                            },
                          ],
                        },
                        {
                          id: 'caffe',
                          name: 'Caffe',
                          year: 2013,
                          era: 'modern',
                          kind: 'concept',
                          origin: 'USA',
                          summary:
                            'A deep learning framework in C++ with a Python interface, which Yangqing Jia wrote during his PhD in Trevor Darrell’s lab at UC Berkeley. An early version called DeCAF was used in the ImageNet challenge in spring 2013, and Caffe was released in December 2013. Its successor Caffe2 was merged into PyTorch in 2018.',
                        },
                      ],
                    },
                  ],
                },
                {
                  id: 'gan',
                  name: 'Generative Adversarial Networks',
                  year: 2014,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'Canada',
                  summary:
                    'Two networks trained against each other, one generating samples and one judging whether they look real. Ian Goodfellow’s group at Montréal proposed it in 2014, and it was the first generative model to produce convincing synthetic photographs.',
                },
                {
                  id: 'word2vec',
                  name: 'Word2Vec',
                  year: 2013,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A technique from Google that learns a vector for each word from the words around it, so that words used alike land close together. It was cheap enough to train on very large text corpora, which made word embeddings common in language processing.',
                  children: [
                    {
                      id: 'glove',
                      name: 'GloVe',
                      year: 2014,
                      era: 'modern',
                      kind: 'concept',
                      origin: 'USA',
                      summary:
                        'A Stanford method for learning word vectors from how often words occur together across a whole corpus, developed as an open source project and published in 2014 as a competitor to word2vec.',
                    },
                  ],
                },
                {
                  id: 'variational-autoencoder',
                  name: 'Variational Autoencoder',
                  year: 2013,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'Diederik Kingma and Max Welling’s network that encodes each input as a probability distribution rather than a single point, and decodes samples drawn from it. That turned the autoencoder into a generative model.',
                },
                {
                  id: 'knowledge-distillation',
                  name: 'Knowledge Distillation',
                  year: 2015,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A small model is trained to imitate the soft outputs of a large one, keeping much of its accuracy at a fraction of the cost. Hinton, Vinyals and Dean named and formulated it in 2015.',
                },
                {
                  id: 'federated-learning',
                  name: 'Federated Learning',
                  year: 2016,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Training one shared model across many devices without collecting their data, by aggregating updates computed on each. Google researchers named it in a February 2016 paper.',
                },
              ],
            },
            {
              id: 'hopfield-network',
              name: 'Hopfield Network',
              year: 1982,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A recurrent network in which every neuron connects to every other, and stored patterns are recalled by settling into low points of an energy function. John Hopfield’s 1982 paper borrowed the method from the physics of spin glasses.',
              children: [
                {
                  id: 'boltzmann-machine',
                  name: 'Boltzmann Machine',
                  year: 1985,
                  era: 'micro',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'A Hopfield network whose units switch on and off at random, with a learning rule that adjusts the weights until the network, left to run, produces patterns as often as the data does. David Ackley, Geoffrey Hinton and Terry Sejnowski published the algorithm in 1985.',
                },
              ],
            },
            {
              id: 'support-vector-machine',
              name: 'Support Vector Machine',
              year: 1992,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A supervised learning model that separates classes with the widest possible margin, developed at AT&T Bell Laboratories. In 1992 Bernhard Boser, Isabelle Guyon and Vladimir Vapnik applied the kernel trick so it could classify nonlinear data, and Corinna Cortes and Vapnik published the soft margin form in 1995.',
            },
          ],
        },
        {
          id: 'expert-systems',
          name: 'Expert Systems',
          year: 1965,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Encoding a specialist’s knowledge as rules. Commercially successful in the 1980s, then buried under maintenance cost.',
          children: [
            {
              id: 'dendral',
              name: 'Dendral',
              year: 1964,
              era: 'integrated',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A Stanford program, begun in 1964 and written in Lisp, that inferred the structure of unknown organic molecules from their mass spectra. It is counted as the first expert system, and MYCIN and XCON descend from it.',
            },
            {
              id: 'xcon',
              name: 'XCON',
              year: 1978,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'John McDermott’s rule based program at Carnegie Mellon, written in OPS5, that chose the components for DEC VAX orders. In use at DEC from 1980, it grew from about 2,500 rules to over 10,000 by 1989 and became hard to maintain.',
            },
            {
              id: 'cyc',
              name: 'Cyc',
              year: 1984,
              era: 'personal',
              kind: 'concept',
              origin: 'USA',
              summary:
                'An attempt to write down common sense as logic, begun by Douglas Lenat in July 1984 at the MCC research consortium and run by Cycorp from 1995. Its hand built ontology grew from about 100,000 terms in 1994 to about 1.5 million in 2017.',
            },
          ],
        },
        {
          id: 'deep-blue',
          name: 'Deep Blue',
          year: 1997,
          era: 'modern',
          kind: 'machine',
          origin: 'USA',
          summary:
            'The first computer to beat a reigning world chess champion in match conditions, evaluating 200 million positions a second on custom hardware.',
          children: [
            {
              id: 'stockfish',
              name: 'Stockfish',
              year: 2008,
              era: 'modern',
              kind: 'concept',
              summary:
                'A free and open source chess engine first released in November 2008, derived from Tord Romstad’s Glaurung. It added an efficiently updatable neural network in 2020 and has won every main engine championship since.',
            },
            {
              id: 'ibm-watson',
              name: 'IBM Watson',
              year: 2011,
              era: 'modern',
              kind: 'machine',
              origin: 'USA',
              summary:
                'A question answering system from IBM\'s DeepQA project that beat Jeopardy! champions Ken Jennings and Brad Rutter in 2011. It answered questions posed in natural language.',
            },
            {
              id: 'monte-carlo-tree-search',
              name: 'Monte Carlo Tree Search',
              year: 2006,
              era: 'modern',
              kind: 'concept',
              summary:
                'A way to search game trees by playing many random games to the end and growing the tree toward the moves that win most. Rémi Coulom named it in 2006, Levente Kocsis and Csaba Szepesvári added the UCT rule for choosing moves, and combined with neural networks it became the search inside AlphaGo.',
            },
          ],
        },
        {
          id: 'diffusion-model',
          name: 'Diffusion Model',
          year: 2015,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A way to generate data by learning to undo a process that slowly adds noise, set out in a March 2015 paper that borrowed from non-equilibrium thermodynamics. The 2020 denoising diffusion probabilistic model of Jonathan Ho, Ajay Jain and Pieter Abbeel made it practical, and it now sits under most image generators.',
          children: [
            {
              id: 'midjourney',
              name: 'Midjourney',
              year: 2022,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A text to image service from a small San Francisco lab led by David Holz, opened as a public beta through a Discord bot on 12 July 2022. Holz said it was already profitable a month later.',
            },
            {
              id: 'nvidia-cosmos',
              name: 'NVIDIA Cosmos',
              year: 2025,
              era: 'modern',
              kind: 'concept',
              summary:
                'An open platform of world foundation models, video tokenizers and curation pipelines for physical AI, announced by NVIDIA at CES in January 2025. Its diffusion and autoregressive models generate physics-aware synthetic video for training robots and autonomous vehicles.',
            },
          ],
        },
        {
          id: 'alphago',
          name: 'AlphaGo',
          year: 2016,
          era: 'modern',
          kind: 'concept',
          origin: 'England',
          summary:
            'Beat one of the world’s best Go players. Combining search with learning was a change of method where brute force was not enough.',
          children: [
            {
              id: 'alphafold-2',
              name: 'AlphaFold 2',
              year: 2020,
              era: 'modern',
              kind: 'concept',
              origin: 'England',
              summary:
                'DeepMind’s protein structure predictor, which won the CASP14 assessment in 2020 with accuracy far above every other entry. Hassabis and Jumper shared the 2024 Nobel Prize in Chemistry for it.',
              children: [
                {
                  id: 'alphafold-3',
                  name: 'AlphaFold 3',
                  year: 2024,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'England',
                  summary:
                    'Announced on 8 May 2024 by Google DeepMind and Isomorphic Labs, it predicts not only proteins but their complexes with DNA, RNA, ligands and ions. A simpler block called the Pairformer replaces the Evoformer of AlphaFold 2, and a diffusion model refines the atoms into place.',
                },
              ],
            },
            {
              id: 'graphcast',
              name: 'GraphCast',
              year: 2023,
              era: 'modern',
              kind: 'concept',
              summary:
                'A graph neural network from Google DeepMind that makes a ten day global weather forecast in under a minute. Published in November 2023 after a 2022 preprint, it beat the most accurate operational deterministic forecast on 90 percent of 1,380 verification targets.',
            },
            {
              id: 'alphazero',
              name: 'AlphaZero',
              year: 2017,
              era: 'modern',
              kind: 'concept',
              origin: 'England',
              summary:
                'DeepMind’s program that learned chess, shogi and Go by playing only against itself, with no opening books or endgame tables. The preprint of 5 December 2017 reported wins over the engines Stockfish and Elmo.',
              children: [
                {
                  id: 'muzero',
                  name: 'MuZero',
                  year: 2019,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'England',
                  summary:
                    'A DeepMind algorithm that learns a model of its environment and plans with it without being given the rules. Introduced in a 2019 preprint and in Nature in 2020, it matched AlphaZero at Go, chess and shogi and also played Atari games.',
                },
              ],
            },
          ],
        },
        {
          id: 'stable-diffusion',
          name: 'Stable Diffusion',
          year: 2022,
          era: 'modern',
          kind: 'concept',
          summary:
            'A latent diffusion model that draws images from text, released in 2022 with its weights. Because it ran on an ordinary consumer GPU, image generation stopped being something only a few labs could do.',
          children: [
            {
              id: 'sora',
              name: 'Sora',
              year: 2024,
              era: 'modern',
              kind: 'concept',
              summary:
                'OpenAI’s text to video model, a diffusion transformer working on patches of video in space and time that could make up to a minute of footage. Shown in February 2024 and opened to paying users in December 2024, it was shut down in 2026, the app in April and the API in September.',
            },
          ],
        },
        {
          id: 'shrdlu',
          name: 'SHRDLU',
          year: 1968,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'An early natural language understanding program written at MIT between 1968 and 1970, in which a user talked to the computer about moving blocks in a simple virtual world. It ran in Micro Planner and Lisp on a PDP-6.',
        },
        {
          id: 'imagenet',
          name: 'ImageNet',
          year: 2009,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A database of millions of hand labelled images, first shown at CVPR in 2009, whose yearly recognition challenge from 2010 became the benchmark that deep learning broke open.',
        },
        {
          id: 'theano',
          name: 'Theano',
          year: 2007,
          era: 'modern',
          kind: 'language',
          origin: 'Canada',
          summary:
            'A Python library and optimizing compiler for array math that runs on CPU or GPU, developed from 2007 at the Montreal Institute for Learning Algorithms. In September 2017 the lab said major development would end with version 1.0, and the code lives on in the Aesara and PyTensor forks.',
        },
        {
          id: 'xgboost',
          name: 'XGBoost',
          year: 2014,
          era: 'modern',
          kind: 'concept',
          summary:
            'An open source gradient boosting library that began as a research project by Tianqi Chen. In the mid 2010s it was the method behind many winning entries in machine learning competitions.',
        },
        {
          id: 'dropout',
          name: 'Dropout',
          year: 2012,
          era: 'modern',
          kind: 'concept',
          summary:
            'A training technique that switches off a random share of a network’s neurons at each step, so no single neuron can be relied on and the network overfits less. Geoffrey Hinton and colleagues introduced it under that name in 2012.',
        },
        {
          id: 'batch-normalization',
          name: 'Batch Normalization',
          year: 2015,
          era: 'modern',
          kind: 'concept',
          summary:
            'Re-centres and rescales the inputs to each layer during training, so deep networks train faster and more stably. Sergey Ioffe and Christian Szegedy introduced it in 2015; why it works so well is still argued over.',
        },
        {
          id: 'u-net',
          name: 'U-Net',
          year: 2015,
          era: 'modern',
          kind: 'concept',
          summary:
            'A convolutional network for image segmentation, built in 2015 to learn from few training images. Its shape later became the denoising network inside diffusion models such as Stable Diffusion.',
        },
        {
          id: 'yolo',
          name: 'YOLO',
          year: 2015,
          era: 'modern',
          kind: 'concept',
          summary:
            'You Only Look Once, a family of real time object detectors first introduced by Joseph Redmon and colleagues in 2015. It finds every object in an image in one pass of a convolutional network, where earlier detectors needed thousands.',
        },
        {
          id: 'faiss',
          name: 'FAISS',
          year: 2017,
          era: 'modern',
          kind: 'concept',
          summary:
            'Facebook AI Similarity Search, an open source library released in February 2017 for finding the nearest vectors in sets too large for memory, with much of it running on GPUs.',
          children: [
            {
              id: 'milvus',
              name: 'Milvus',
              year: 2019,
              era: 'modern',
              kind: 'concept',
              summary:
                'An open source distributed vector database from Zilliz for similarity search over very large sets of embeddings. Zilliz has developed it since 2017 and opened its code in 2019, and it graduated from the Linux Foundation’s LF AI and Data incubation in June 2021.',
            },
            {
              id: 'qdrant',
              name: 'Qdrant',
              year: 2021,
              era: 'modern',
              kind: 'concept',
              summary:
                'An open-source vector similarity search engine and database written in Rust, begun by Andrey Vasnetsov on GitHub in 2020 and formally established with André Zayarni in 2021. It pairs HNSW approximate nearest neighbour indexing with payload filtering for semantic search and retrieval-augmented generation workloads.',
            },
          ],
        },
        {
          id: 'genetic-algorithm',
          name: 'Genetic Algorithm',
          year: 1975,
          era: 'micro',
          kind: 'concept',
          summary:
            'A search method that evolves a population of candidate solutions through selection, crossover and mutation. Barricelli and Fraser simulated evolution on computers in the 1950s, but the method spread through John Holland’s 1975 book Adaptation in Natural and Artificial Systems.',
        },
        {
          id: 'k-means',
          name: 'k-means Clustering',
          year: 1957,
          era: 'transistor',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Splits data into k groups, each gathered around its nearest mean. Stuart Lloyd proposed the standard algorithm at Bell Labs in 1957 for pulse code modulation, and James MacQueen named it k-means in 1967.',
        },
        {
          id: 'id3-algorithm',
          name: 'ID3 Decision Trees',
          year: 1986,
          era: 'micro',
          kind: 'concept',
          summary:
            'A greedy algorithm that learns a decision tree from data by splitting first on the attribute that carries the most information. Ross Quinlan published it in Induction of Decision Trees in 1986, and his C4.5 followed.',
          children: [
            {
              id: 'random-forest',
              name: 'Random Forest',
              year: 1995,
              era: 'micro',
              kind: 'concept',
              summary:
                'Many decision trees, each trained on a random slice of the data and features, vote on the answer. Tin Kam Ho built the first random decision forests in 1995, and Leo Breiman’s 2001 paper added bagging and made the method standard.',
            },
          ],
        },
        {
          id: 'adaboost',
          name: 'AdaBoost',
          year: 1995,
          era: 'micro',
          kind: 'concept',
          summary:
            'Combines many weak classifiers into a strong one, giving more weight each round to the examples the earlier ones got wrong. Yoav Freund and Robert Schapire formulated it in 1995 and shared the 2003 Gödel Prize for it.',
        },
      ],
    },
    {
      id: 'quantum',
      name: 'Quantum Computing',
      era: 'modern',
      kind: 'group',
      summary: 'Replacing the bit with the qubit to get different scaling on certain problems.',
      children: [
        {
          id: 'transmon',
          name: 'Transmon',
          year: 2007,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A superconducting qubit designed at Yale and Sherbrooke in 2007, shunted by a large capacitor so it is far less sensitive to charge noise than the Cooper-pair box before it. Most large superconducting quantum processors are built from transmons.',
        },
        {
          id: 'feynman-quantum',
          name: 'Quantum Simulation Proposal',
          year: 1982,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Richard Feynman argued that simulating quantum systems efficiently on a classical computer is not possible, and that it would take a quantum machine.',
        },
        {
          id: 'shor-algorithm',
          name: "Shor's Algorithm",
          year: 1994,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'An algorithm that factors large numbers quickly on a quantum computer. Threatening public key cryptography is what made the field serious.',
        },
        {
          id: 'grover-algorithm',
          name: "Grover's Algorithm",
          year: 1996,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary: 'A quadratic speedup for unstructured search.',
        },
        {
          id: 'dwave-one',
          name: 'D-Wave One',
          year: 2011,
          era: 'modern',
          kind: 'machine',
          origin: 'Canada',
          summary:
            'The first commercially sold quantum machine. Not general purpose, but a quantum annealer for optimisation.',
        },
        {
          id: 'ibm-quantum',
          name: 'IBM Quantum Experience',
          year: 2016,
          era: 'modern',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Put a quantum processor on the cloud for anyone to use, and took the field out of the academic lab.',
          children: [
            {
              id: 'qiskit',
              name: 'Qiskit',
              year: 2017,
              era: 'modern',
              kind: 'concept',
              summary:
                'IBM Research’s open source Python toolkit for writing quantum circuits and running them on real quantum processors or on simulators.',
            },
          ],
        },
        {
          id: 'sycamore',
          name: 'Google Sycamore',
          year: 2019,
          era: 'modern',
          kind: 'machine',
          origin: 'USA',
          summary:
            'Announced as performing a specific, narrow computation beyond the reach of classical machines. The claim was debated for a long time afterwards.',
          children: [
            {
              id: 'google-willow',
              name: 'Google Willow',
              year: 2024,
              era: 'modern',
              kind: 'machine',
              origin: 'USA',
              summary:
                'A 105 qubit superconducting chip announced in December 2024. The first to show error correction improving as it grew: each step from a 3 by 3 to a 5 by 5 to a 7 by 7 grid halved the error rate.',
            },
          ],
        },
        {
          id: 'quantinuum-helios',
          name: 'Quantinuum Helios',
          year: 2025,
          era: 'modern',
          kind: 'machine',
          summary:
            'A trapped-ion quantum computer launched in November 2025, its 98 qubits single barium ions held above a chip. Quantinuum reports the highest gate fidelities of any commercial machine.',
        },
        {
          id: 'quantum-error-correction',
          name: 'Quantum Error Correction',
          year: 1995,
          era: 'modern',
          kind: 'concept',
          summary:
            'Protecting quantum information from noise by spreading one logical qubit across several physical ones, so errors can be found and undone. Peter Shor’s nine qubit code of 1995 was the first quantum code.',
          children: [
            {
              id: 'surface-code',
              name: 'Surface Code',
              year: 1997,
              era: 'modern',
              kind: 'concept',
              summary:
                'A quantum error correcting code laid out on a flat grid of qubits, where each check touches only neighbours. Alexei Kitaev introduced its first form, the toric code, in 1997, and Google Quantum AI has run a distance 7 version on its Willow chip.',
            },
            {
              id: 'amazon-ocelot',
              name: 'Amazon Ocelot',
              year: 2025,
              era: 'modern',
              kind: 'machine',
              origin: 'USA',
              summary:
                'A prototype superconducting quantum chip announced by AWS and Caltech on 27 February 2025 and published in Nature, using bosonic cat qubits to suppress bit flip errors in hardware. Its concatenated architecture aims to cut the hardware overhead of quantum error correction by up to ninety percent compared with standard approaches.',
            },
          ],
        },
        {
          id: 'trapped-ion-quantum',
          name: 'Trapped-Ion Quantum Computer',
          year: 1995,
          era: 'modern',
          kind: 'concept',
          summary:
            'Qubits stored in single charged atoms, held in place by electromagnetic fields and coupled with lasers. Ignacio Cirac and Peter Zoller proposed the first scheme for a controlled-NOT gate with trapped ions in 1995, and the basic operations of a quantum computer have been shown with the highest accuracy on this platform.',
        },
        {
          id: 'majorana-1',
          name: 'Majorana 1',
          year: 2025,
          era: 'modern',
          kind: 'processor',
          origin: 'USA',
          summary:
            'Microsoft’s first quantum chip, an indium arsenide and aluminium device with room for eight qubits, announced in February 2025 as a step toward topological qubits. Whether it really shows Majorana zero modes is disputed, and the Majorana 2 that followed in 2026 drew the same doubts.',
        },
      ],
    },
  ],
}
