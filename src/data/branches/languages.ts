import type { ComputerDatum } from '../types'

/**
 * Programming languages. Nesting follows influence, which for languages is the
 * closest thing there is to descent: ALGOL -> CPL -> BCPL -> B -> C is a real
 * chain of people rewriting the last language to fit a smaller machine.
 */
export const languages: ComputerDatum = {
  id: 'languages',
  name: 'Programming Languages',
  era: 'integrated',
  kind: 'group',
  summary:
    'Fifty years of turning away from machine code. The ALGOL to C chain advanced by squeezing each language onto a smaller machine.',
  children: [
    {
      id: 'early-languages',
      name: 'First Languages',
      era: 'tube',
      kind: 'group',
      summary: 'The idea of translating readable instructions into machine code.',
      children: [
        {
          id: 'assembly',
          name: 'Assembly',
          year: 1949,
          era: 'tube',
          kind: 'language',
          summary:
            'Mnemonics in place of numeric opcodes. The first assembler ran on EDSAC; the only language family that maps one to one onto the machine.',
        },
        {
          id: 'a-0',
          name: 'A-0',
          year: 1952,
          era: 'tube',
          kind: 'language',
          origin: 'USA',
          summary:
            'Grace Hopper’s system for UNIVAC, the first known compiler. It showed that a program could translate a program.',
        },
        {
          id: 'autocode',
          name: 'Autocode',
          year: 1952,
          era: 'tube',
          kind: 'language',
          origin: 'England',
          summary: 'One of the first attempts at a high level language, written for the Manchester machines.',
        },
        {
          id: 'apl',
          name: 'APL',
          year: 1966,
          era: 'integrated',
          kind: 'language',
          origin: 'USA',
          summary:
            "Kenneth Iverson's mathematical notation, named after his 1962 book A Programming Language, running as a time-sharing system at IBM by November 1966. The whole array is the basic value, written with a set of special symbols.",
          children: [
            {
              id: 'j-language',
              name: 'J',
              year: 1990,
              era: 'modern',
              kind: 'language',
              summary:
                'Kenneth Iverson and Roger Hui’s array language of the early 1990s, based on APL but written with plain ASCII characters, using dots and colons to make new words. Free software under the GPL since 2011.',
            },
          ],
        },
        {
          id: 'forth',
          name: 'Forth',
          year: 1970,
          era: 'integrated',
          kind: 'language',
          origin: 'USA',
          summary:
            "Chuck Moore's stack language and interactive system, grown from the personal programming system he had kept since 1968 and first used by others in 1970, starting with Elizabeth Rather at the National Radio Astronomy Observatory. A whole development environment could fit in the memory of an 8-bit machine.",
        },
      ],
    },
    {
      id: 'fortran-line',
      name: 'The Fortran Line',
      era: 'transistor',
      kind: 'group',
      summary: 'The language of scientific computation.',
      children: [
        {
          id: 'fortran',
          name: 'Fortran',
          year: 1957,
          era: 'transistor',
          kind: 'language',
          origin: 'USA',
          summary:
            'John Backus’s team wrote the first widely used high level language for the IBM 704. It was accepted because its output competed with hand written assembly.',
          facts: ['Still used in weather and fluid dynamics codes'],
          children: [
            {
              id: 'fortran-77',
              name: 'Fortran 77',
              year: 1978,
              era: 'micro',
              kind: 'language',
              summary: 'Structured control flow and a character type arrived.',
              children: [
                {
                  id: 'fortran-90',
                  name: 'Fortran 90',
                  year: 1991,
                  era: 'modern',
                  kind: 'language',
                  summary: 'Array operations, modules, and free form source.',
                },
              ],
            },
            {
              id: 'matlab',
              name: 'MATLAB',
              year: 1984,
              era: 'personal',
              kind: 'language',
              origin: 'USA',
              summary:
                'Cleve Moler wrote the first MATLAB in the late 1970s as an interactive matrix calculator for his students. Jack Little and Steve Bangert rewrote it in C, and MathWorks released it commercially in 1984.',
              children: [
                {
                  id: 'gnu-octave',
                  name: 'GNU Octave',
                  year: 1993,
                  era: 'personal',
                  kind: 'language',
                  summary:
                    'A free numerical computing language, mostly compatible with MATLAB, written by John W. Eaton as part of the GNU Project. The first alpha came out in January 1993 and version 1.0 in February 1994; it is named after the chemical engineer Octave Levenspiel.',
                },
              ],
            },
          ],
        },
        {
          id: 'blas',
          name: 'BLAS',
          year: 1979,
          era: 'micro',
          kind: 'concept',
          summary:
            'Basic Linear Algebra Subprograms: low level vector routines published as a Fortran library in 1979, later extended to matrices. Its interface became the standard that numerical libraries and GPU vendors still implement.',
          children: [
            {
              id: 'lapack',
              name: 'LAPACK',
              year: 1992,
              era: 'micro',
              kind: 'concept',
              summary:
                'The standard library for linear systems, least squares and eigenvalue problems, built on BLAS. It succeeded LINPACK and EISPACK and was designed around the caches of newer processors.',
            },
          ],
        },
      ],
    },
    {
      id: 'lisp-line',
      name: 'The Lisp Line',
      era: 'transistor',
      kind: 'group',
      summary: 'Languages in which code is also data.',
      children: [
        {
          id: 'lisp',
          name: 'Lisp',
          year: 1958,
          era: 'transistor',
          kind: 'language',
          origin: 'USA',
          summary:
            'John McCarthy derived it from the lambda calculus. It introduced recursion, garbage collection, the conditional expression, and programs that write programs.',
          facts: ['Code and data share one structure', 'The first language with garbage collection'],
          children: [
            {
              id: 'garbage-collection',
              name: 'Garbage Collection',
              year: 1959,
              era: 'transistor',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Automatic memory management that finds memory a program can no longer reach and reclaims it. John McCarthy invented it around 1959 to spare Lisp programmers from freeing memory by hand, and most languages since have relied on it.',
            },
            {
              id: 'mathematica',
              name: 'Wolfram Mathematica',
              year: 1988,
              era: 'personal',
              kind: 'language',
              origin: 'USA',
              summary:
                'Stephen Wolfram’s system for symbolic and numeric mathematics, released in June 1988. The Wolfram Language underneath is fundamentally based on Lisp.',
            },
            {
              id: 'scheme',
              name: 'Scheme',
              year: 1975,
              era: 'micro',
              kind: 'language',
              origin: 'USA',
              summary:
                'Lisp reduced to something small and consistent. Tail call optimisation and lexical scope became part of the standard.',
            },
            {
              id: 'common-lisp',
              name: 'Common Lisp',
              year: 1984,
              era: 'micro',
              kind: 'language',
              summary: 'An effort to unify scattered Lisp dialects into one standard.',
            },
            {
              id: 'clojure',
              name: 'Clojure',
              year: 2007,
              era: 'modern',
              kind: 'language',
              summary:
                'A Lisp on the JVM built around immutable data structures, designed for concurrency.',
            },
          ],
        },
      ],
    },
    {
      id: 'algol-line',
      name: 'The ALGOL Line',
      era: 'integrated',
      kind: 'group',
      summary: 'Most of today’s languages take their syntax from here.',
      children: [
        {
          id: 'algol-60',
          name: 'ALGOL 60',
          year: 1960,
          era: 'integrated',
          kind: 'language',
          summary:
            'The first language with block structure, recursion, and a formal grammar. Barely used itself, but it influenced nearly everything.',
          facts: ['Syntax defined in BNF', 'An improvement on almost all of its successors'],
          children: [
            {
              id: 'pl-i',
              name: 'PL/I',
              year: 1964,
              era: 'integrated',
              kind: 'language',
              origin: 'USA',
              summary:
                'IBM and its SHARE user group set out to extend Fortran for business work, found they could not, and designed a new language based loosely on ALGOL instead. The first definition appeared in 1964 and the first compiler in 1966; it is still in use on mainframes.',
            },
            {
              id: 'cpl',
              name: 'CPL',
              year: 1963,
              era: 'integrated',
              kind: 'language',
              origin: 'England',
              summary: 'A Cambridge and London collaboration. Too large ever to get a full compiler.',
              children: [
                {
                  id: 'bcpl',
                  name: 'BCPL',
                  year: 1967,
                  era: 'integrated',
                  kind: 'language',
                  origin: 'England',
                  summary:
                    'CPL made portable and plain. Curly brace blocks and the hello world tradition start here.',
                  children: [
                    {
                      id: 'b-language',
                      name: 'B',
                      year: 1969,
                      era: 'network',
                      kind: 'language',
                      origin: 'USA',
                      summary: 'Ken Thompson’s attempt to fit BCPL onto a small machine.',
                      children: [
                        {
                          id: 'c-language',
                          name: 'C',
                          year: 1972,
                          era: 'network',
                          kind: 'language',
                          origin: 'USA',
                          summary:
                            'Dennis Ritchie added a type system to B. Unix was rewritten in it, and it became the common language of systems programming and still is.',
                          facts: ['Close to the hardware but portable', 'Most kernels today are written in C'],
                          children: [
                              {
                                id: 'verilog',
                                name: 'Verilog',
                                year: 1984,
                                era: 'micro',
                                kind: 'language',
                                origin: 'USA',
                                summary:
                                  'A hardware description language written by Prabhu Goel, Phil Moorby and Chi-Lai Huang between late 1983 and early 1984 to simulate digital circuits, with a syntax deliberately close to C. Standardised as IEEE 1364 and merged into SystemVerilog in 2009.',
                              },
                            {
                              id: 'cpp',
                              name: 'C++',
                              year: 1985,
                              era: 'micro',
                              kind: 'language',
                              origin: 'Denmark / USA',
                              summary:
                                'Bjarne Stroustrup added classes and templates to C. Its zero cost abstraction principle made it the language of games, browsers, and financial infrastructure.',
                              children: [
                                {
                                  id: 'cpp20',
                                  name: 'C++20',
                                  year: 2020,
                                  era: 'modern',
                                  kind: 'language',
                                  summary:
                                    'The revision of C++ that added concepts, modules, coroutines and ranges. ISO approved it on 4 September 2020 and published it as ISO/IEC 14882:2020 that December.',
                                },
                                {
                                  id: 'cpp26',
                                  name: 'C++26',
                                  year: 2026,
                                  era: 'modern',
                                  kind: 'language',
                                  summary:
                                    'The ISO C++ revision whose technical work WG21 completed in March 2026 and revised in November 2026 after the October draft ballot. It adds compile-time reflection through std::meta, language contracts and the std::execution framework for asynchronous work.',
                                },
                                {
                                  id: 'qt',
                                  name: 'Qt',
                                  year: 1995,
                                  era: 'modern',
                                  kind: 'concept',
                                  summary:
                                    'A cross platform C++ framework for graphical applications, first released publicly by Trolltech on 20 May 1995. The same code runs as a native application on Linux, Windows, macOS, Android and embedded systems with little or no change.',
                                },
                                {
                                  id: 'java',
                                  name: 'Java',
                                  year: 1995,
                                  era: 'modern',
                                  kind: 'language',
                                  origin: 'USA',
                                  summary:
                                    'Solved portability by running on a virtual machine. The default for enterprise server software for a long time.',
                                  facts: ['Write once, run anywhere', 'Garbage collection by default'],
                                  children: [
                                    {
                                      id: 'graalvm',
                                      name: 'GraalVM',
                                      year: 2019,
                                      era: 'modern',
                                      kind: 'component',
                                      summary:
                                        'A Java development kit whose compiler is written in Java, grown from the Maxine virtual machine at Sun Labs, now Oracle Labs. It can also compile Java ahead of time into native executables that start quickly, and its Truffle framework runs other languages. First production release, 19.0, in May 2019.',
                                    },
                                    {
                                      id: 'csharp',
                                      name: 'C#',
                                      year: 2000,
                                      era: 'modern',
                                      kind: 'language',
                                      origin: 'USA',
                                      summary:
                                        'Microsoft’s language for .NET. It started close to Java and then went its own way.',
                                    },
                                    {
                                      id: 'java-applet',
                                      name: 'Java applet',
                                      year: 1995,
                                      era: 'modern',
                                      kind: 'concept',
                                      summary:
                                        'Small Java programs delivered from a web page and run in a Java virtual machine beside the browser, introduced with the first Java release in 1995. Browsers began dropping the NPAPI plug-ins they needed in 2013, and Java 26 removed the applet API in 2026.',
                                    },
                                    {
                                      id: 'kotlin',
                                      name: 'Kotlin',
                                      year: 2011,
                                      era: 'modern',
                                      kind: 'language',
                                      origin: 'Russia / Czechia',
                                      summary:
                                        'Runs alongside Java on the JVM, shorter and null safe. The default for Android development.',
                                      children: [
                                        {
                                          id: 'jetpack-compose',
                                          name: 'Jetpack Compose',
                                          year: 2021,
                                          era: 'modern',
                                          kind: 'component',
                                          origin: 'USA',
                                          summary:
                                            'Google’s declarative interface toolkit for Kotlin, where screens are written as composable functions. Previewed in May 2019 and ready for production in July 2021, it is the Android counterpart of SwiftUI.',
                                        },
                                      ],
                                    },
                                    {
                                      id: 'scala',
                                      name: 'Scala',
                                      year: 2004,
                                      era: 'modern',
                                      kind: 'language',
                                      origin: 'Switzerland',
                                      summary:
                                        'Combined object oriented and functional styles on the JVM.',
                                    },
                                    {
                                      id: 'java-virtual-threads',
                                      name: 'Virtual Threads (Project Loom)',
                                      year: 2023,
                                      era: 'modern',
                                      kind: 'concept',
                                      summary:
                                        'Lightweight threads scheduled by the Java runtime instead of the operating system, so one server can keep millions of them. Final in JDK 21 on 19 September 2023 through JEP 444, they brought back the plain thread per request style for busy servers.',
                                    },
                                  ],
                                },
                                {
                                  id: 'rust',
                                  name: 'Rust',
                                  year: 2010,
                                  era: 'modern',
                                  kind: 'language',
                                  origin: 'USA',
                                  summary:
                                    'Ownership and borrowing give memory safety at compile time without a garbage collector. Used in kernels and browser engines.',
                                },
                                {
                                  id: 'cpp11',
                                  name: 'C++11',
                                  year: 2011,
                                  era: 'modern',
                                  kind: 'language',
                                  summary:
                                    'The 2011 revision of the C++ standard, known as C++0x while it was expected before 2010. It brought multithreading support, lambda functions and rvalue references for move semantics, and replaced C++03.',
                                },
                              ],
                            },
                            {
                              id: 'objective-c',
                              name: 'Objective-C',
                              year: 1984,
                              era: 'micro',
                              kind: 'language',
                              origin: 'USA',
                              summary:
                                'Smalltalk style message passing bolted onto C. The language of NeXTSTEP, then macOS and iOS applications.',
                              children: [
                                {
                                  id: 'swift',
                                  name: 'Swift',
                                  year: 2014,
                                  era: 'modern',
                                  kind: 'language',
                                  origin: 'USA',
                                  summary:
                                    'Apple’s safe and readable replacement for Objective-C.',
                                  children: [
                                    {
                                      id: 'swiftui',
                                      name: 'SwiftUI',
                                      year: 2019,
                                      era: 'modern',
                                      kind: 'component',
                                      origin: 'USA',
                                      summary:
                                        'Apple’s declarative framework for building interfaces in Swift, announced at WWDC on 3 June 2019 and shipped in iOS 13 and macOS Catalina. It now covers every Apple platform.',
                                    },
                                  ],
                                },
                              ],
                            },
                            {
                              id: 'go',
                              name: 'Go',
                              year: 2009,
                              era: 'modern',
                              kind: 'language',
                              origin: 'USA',
                              summary:
                                'An attempt to get back C’s simplicity and fast compilation. Concurrency through goroutines; most cloud infrastructure is written in it.',
                            },
                            {
                              id: 'zig',
                              name: 'Zig',
                              year: 2016,
                              era: 'modern',
                              kind: 'language',
                              summary:
                                'Systems programming with no hidden control flow and no hidden allocation. Aimed squarely at replacing C.',
                            },
                            {
                              id: 'ansi-c',
                              name: 'ANSI C (C89)',
                              year: 1989,
                              era: 'micro',
                              kind: 'language',
                              origin: 'USA',
                              summary:
                                'The first standard for C, completed by the ANSI committee in 1989 as X3.159-1989 and adopted by ISO the next year as ISO/IEC 9899:1990. It fixed the language that portable C code still targets.',
                            },
                            {
                              id: 'c99',
                              name: 'C99',
                              year: 1999,
                              era: 'modern',
                              kind: 'language',
                              summary:
                                'The 1999 revision of the C standard, ISO/IEC 9899:1999. It added long long, _Bool, variable length arrays, designated initializers and support for IEEE 754 floating point.',
                            },
                            {
                              id: 'c23',
                              name: 'C23',
                              year: 2024,
                              era: 'modern',
                              kind: 'language',
                              summary:
                                'The current C standard, ISO/IEC 9899:2024, published on 31 October 2024 after work that began in 2016 as C2x. It supersedes C17, and GCC supports it fully.',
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
              id: 'simula',
              name: 'Simula 67',
              year: 1967,
              era: 'integrated',
              kind: 'language',
              origin: 'Norway',
              summary:
                'The language that invented classes and objects, and the start of object oriented programming.',
              children: [
                {
                  id: 'smalltalk',
                  name: 'Smalltalk',
                  year: 1972,
                  era: 'micro',
                  kind: 'language',
                  origin: 'USA',
                  summary:
                    'Alan Kay’s team at Xerox PARC. Everything is an object and everything is a message. The graphical interface and the integrated development environment came from here.',
                  children: [
                    {
                      id: 'self-language',
                      name: 'Self',
                      year: 1987,
                      era: 'micro',
                      kind: 'language',
                      origin: 'USA',
                      summary:
                        'A prototype based dialect of Smalltalk designed by David Ungar and Randall Smith at Xerox PARC in 1986. Its just in time compilation work went into the HotSpot virtual machine for Java.',
                    },
                    {
                      id: 'squeak',
                      name: 'Squeak',
                      year: 1996,
                      era: 'modern',
                      kind: 'language',
                      origin: 'USA',
                      summary:
                        'A portable Smalltalk derived from Smalltalk-80 by a group that included Alan Kay, Dan Ingalls and Adele Goldberg, first at Apple and then at Walt Disney Imagineering, released in 1996. Its virtual machine is generated from code written in Squeak itself.',
                    },
                    {
                      id: 'model-view-controller',
                      name: 'Model-View-Controller',
                      year: 1979,
                      era: 'micro',
                      kind: 'concept',
                      origin: 'USA',
                      summary:
                        'An architectural pattern that splits interactive software into the data (model), the display (view) and the code handling user input (controller). Trygve Reenskaug formulated it in 1979 while working on Smalltalk-79 at Xerox PARC, and web frameworks later carried it into server and browser apps.',
                    },
                    {
                      id: 'design-patterns',
                      name: 'Design Patterns',
                      year: 1994,
                      era: 'modern',
                      kind: 'concept',
                      summary:
                        'The "Gang of Four" book that catalogued 23 classic solutions to recurring problems in object oriented design, with examples in C++ and Smalltalk. It has sold more than 500,000 copies and gave software engineers a shared vocabulary.',
                    },
                  ],
                },
                {
                  id: 'eiffel',
                  name: 'Eiffel',
                  year: 1986,
                  era: 'micro',
                  kind: 'language',
                  summary:
                    'An object oriented language Bertrand Meyer conceived in 1985 and released in 1986, built around design by contract. Many of its ideas were later taken up by Java and C#.',
                },
                {
                  id: 'uml',
                  name: 'Unified Modeling Language',
                  year: 1997,
                  era: 'modern',
                  kind: 'language',
                  summary:
                    'A standard visual notation for drawing the structure, behaviour and interactions of object oriented software. Grady Booch, James Rumbaugh and Ivar Jacobson merged their methods at Rational Software, and the Object Management Group adopted UML 1.1 in November 1997.',
                },
              ],
            },
            {
              id: 'pascal',
              name: 'Pascal',
              year: 1970,
              era: 'integrated',
              kind: 'language',
              origin: 'Switzerland',
              summary:
                'Niklaus Wirth’s disciplined, readable teaching language. A generation learned to program in it.',
              children: [
                {
                  id: 'turbo-pascal',
                  name: 'Turbo Pascal',
                  year: 1983,
                  era: 'micro',
                  kind: 'language',
                  summary:
                    'Editor and compiler in one product, compiling in seconds. Its low price made PC programming widespread.',
                  children: [
                    {
                      id: 'delphi',
                      name: 'Delphi',
                      year: 1995,
                      era: 'modern',
                      kind: 'language',
                      summary: 'Visual interface design joined to Object Pascal.',
                    },
                  ],
                },
                {
                  id: 'modula-2',
                  name: 'Modula-2',
                  year: 1978,
                  era: 'micro',
                  kind: 'language',
                  origin: 'Switzerland',
                  summary: 'Wirth’s successor, focused on modules and separate compilation.',
                  children: [
                    {
                      id: 'oberon',
                      name: 'Oberon',
                      year: 1987,
                      era: 'personal',
                      kind: 'language',
                      origin: 'Switzerland',
                      summary:
                        'Wirth’s successor to Modula-2, more powerful and at the same time simpler. Its main new idea was extending record types, and it was written together with an operating system of the same name at ETH Zurich.',
                    },
                    {
                      id: 'modula-3',
                      name: 'Modula-3',
                      year: 1988,
                      era: 'micro',
                      kind: 'language',
                      summary:
                        'A safe systems language from the DEC Systems Research Center and Olivetti, successor to Modula-2+. Little used in industry, but it influenced Java, C#, Python and Nim.',
                    },
                  ],
                },
              ],
            },
            {
              id: 'ada',
              name: 'Ada',
              year: 1980,
              era: 'micro',
              kind: 'language',
              summary:
                'Designed for the US Department of Defense: strongly typed, with concurrency in the language. Still used in avionics and rail software.',
              children: [
                {
                  id: 'vhdl',
                  name: 'VHDL',
                  year: 1987,
                  era: 'micro',
                  kind: 'language',
                  origin: 'USA',
                  summary:
                    "A hardware description language begun in 1983 under a US Air Force contract for the Defense Department's VHSIC program, so that suppliers could document the behaviour of their chips. It borrows heavily from Ada in concept and syntax and became the standard IEEE 1076 in 1987.",
                },
              ],
            },
          ],
        },
        {
          id: 'bnf',
          name: 'Backus-Naur Form',
          year: 1959,
          era: 'transistor',
          kind: 'concept',
          summary:
            'A notation for writing down the grammar of a programming language. John Backus proposed it in 1959 to define ALGOL 58, and Peter Naur used it for the ALGOL 60 report.',
        },
      ],
    },
    {
      id: 'business-languages',
      name: 'Business Languages',
      era: 'transistor',
      kind: 'group',
      summary: 'Languages designed for record processing and reporting.',
      children: [
        {
          id: 'cobol',
          name: 'COBOL',
          year: 1959,
          era: 'transistor',
          kind: 'language',
          origin: 'USA',
          summary:
            'Near English syntax for processing business records. Billions of lines are still running in banking and insurance.',
          facts: ['Grace Hopper’s FLOW-MATIC was a direct influence'],
        },
        {
          id: 'rpg',
          name: 'RPG',
          year: 1959,
          era: 'transistor',
          kind: 'language',
          summary: 'IBM’s report generation language, long lived on midrange systems.',
        },
        {
          id: 'sql',
          name: 'SQL',
          year: 1974,
          era: 'network',
          kind: 'language',
          origin: 'USA',
          summary:
            'Developed at IBM on top of Codd’s relational model. You state what you want and the system decides how to find it.',
          facts: ['Declarative: what, not how', 'The common language of data access for fifty years'],
          children: [
            {
              id: 'gql',
              name: 'Graph Query Language (GQL)',
              year: 2024,
              era: 'modern',
              kind: 'language',
              summary:
                'An international standard declarative query language for property graph databases, published in April 2024 as ISO/IEC 39075. Developed by the ISO working group behind SQL, it is the first new ISO database query language standard since SQL in 1987.',
            },
          ],
        },
      ],
    },
    {
      id: 'teaching-languages',
      name: 'Teaching and Home Computer Languages',
      era: 'personal',
      kind: 'group',
      summary: 'The first languages most people ever met.',
      children: [
        {
          id: 'basic',
          name: 'BASIC',
          year: 1964,
          era: 'integrated',
          kind: 'language',
          origin: 'USA',
          summary:
            'Kemeny and Kurtz wrote it at Dartmouth so that non specialists could program too. It later shipped built into nearly every home computer.',
          children: [
            {
              id: 'visual-basic',
              name: 'Visual Basic',
              year: 1991,
              era: 'modern',
              kind: 'language',
              summary:
                'Building a Windows application by dragging a form together. A large share of internal business software was written in it.',
            },
          ],
        },
        {
          id: 'logo',
          name: 'Logo',
          year: 1967,
          era: 'integrated',
          kind: 'language',
          origin: 'USA',
          summary:
            'Seymour Papert designed it to teach children programming. Turtle graphics.',
          children: [
            {
              id: 'scratch',
              name: 'Scratch',
              year: 2007,
              era: 'modern',
              kind: 'language',
              origin: 'USA',
              summary: 'Programming by snapping blocks together, the Logo tradition in its current form.',
            },
          ],
        },
      ],
    },
    {
      id: 'functional-logic',
      name: 'Functional and Logic Languages',
      era: 'micro',
      kind: 'group',
      summary: 'Languages that state expressions and rules rather than steps.',
      children: [
        {
          id: 'prolog',
          name: 'Prolog',
          year: 1972,
          era: 'micro',
          kind: 'language',
          origin: 'France',
          summary:
            'You write facts and rules, and the system resolves the query. The main language of logic programming.',
          children: [
            {
              id: 'datalog',
              name: 'Datalog',
              year: 1977,
              era: 'micro',
              kind: 'language',
              summary:
                'A declarative logic language that is syntactically a subset of Prolog but usually evaluated bottom up, used as a query language for deductive databases. It became a field of its own around 1977, after a workshop on logic and databases.',
            },
          ],
        },
        {
          id: 'ml',
          name: 'ML',
          year: 1973,
          era: 'micro',
          kind: 'language',
          origin: 'England',
          summary:
            'Written for a theorem prover. Type inference and pattern matching spread from here into every modern language.',
          children: [
            {
              id: 'isabelle',
              name: 'Isabelle',
              year: 1986,
              era: 'micro',
              kind: 'language',
              origin: 'UK',
              summary:
                'A generic proof assistant in the LCF tradition, written in Standard ML by Lawrence Paulson at Cambridge, who described it in 1986. Its higher order logic form, Isabelle/HOL, and the Archive of Formal Proofs made it one of the main tools for machine checked mathematics and software.',
            },
            {
              id: 'ocaml',
              name: 'OCaml',
              year: 1996,
              era: 'modern',
              kind: 'language',
              origin: 'France',
              summary: 'ML with object support and a fast native compiler.',
            },
            {
              id: 'haskell',
              name: 'Haskell',
              year: 1990,
              era: 'modern',
              kind: 'language',
              summary:
                'Purely functional and lazily evaluated, with side effects constrained by the type system.',
              children: [
                {
                  id: 'agda',
                  name: 'Agda',
                  year: 2007,
                  era: 'modern',
                  kind: 'language',
                  origin: 'Sweden',
                  summary:
                    'A dependently typed functional language and proof assistant from Chalmers, rewritten by Ulf Norell as Agda 2 in 2007 with a Haskell like syntax. Proofs are written as ordinary programs.',
                  children: [
                    {
                      id: 'idris',
                      name: 'Idris',
                      year: 2007,
                      era: 'modern',
                      kind: 'language',
                      origin: 'UK',
                      summary:
                        'A purely functional language with dependent types, started by Edwin Brady at the University of St Andrews in 2007. Its type system is close to Agda’s, but it puts more weight on side effects and ordinary programs, and it doubles as a proof assistant.',
                    },
                  ],
                },
                {
                  id: 'elm',
                  name: 'Elm',
                  year: 2012,
                  era: 'modern',
                  kind: 'language',
                  summary:
                    'A purely functional language for web interfaces that compiles to JavaScript, begun by Evan Czaplicki as his thesis in 2012. Its compiler checks types so closely that it advertises no runtime exceptions in practice.',
                },
              ],
            },
            {
              id: 'fsharp',
              name: 'F#',
              year: 2005,
              era: 'modern',
              kind: 'language',
              summary: 'The ML tradition carried onto .NET.',
            },
            {
              id: 'lean',
              name: 'Lean',
              year: 2013,
              era: 'modern',
              kind: 'language',
              summary:
                'A proof assistant and functional programming language, developed mainly by Leonardo de Moura at Microsoft Research from 2013. A proof written in it is checked by the machine, and de Moura and Sebastian Ullrich described Lean 4 in 2021.',
            },
            {
              id: 'standard-ml',
              name: 'Standard ML',
              year: 1983,
              era: 'micro',
              kind: 'language',
              summary:
                'A standardised dialect of ML with a formal specification, written as typing rules and operational semantics in The Definition of Standard ML of 1990 and revised in 1997. Popular for compilers, language research and theorem provers.',
            },
            {
              id: 'miranda',
              name: 'Miranda',
              year: 1985,
              era: 'micro',
              kind: 'language',
              origin: 'UK',
              summary:
                'A lazy, purely functional language by David Turner, the first purely functional language with commercial support. It strongly influenced Haskell and was released as open source in 2020.',
            },
            {
              id: 'rocq',
              name: 'Rocq (Coq)',
              year: 1989,
              era: 'micro',
              kind: 'language',
              origin: 'France',
              summary:
                'An interactive proof assistant begun in 1984 at INRIA Rocquencourt as an implementation of the Calculus of Constructions, first released in 1989 under the name Coq. It was renamed the Rocq Prover in 2025, and its team received the 2013 ACM Software System Award.',
              children: [
                {
                  id: 'compcert',
                  name: 'CompCert',
                  year: 2005,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'France',
                  summary:
                    'A C compiler whose passes are proven in Rocq to preserve the meaning of the program, the first practically useful optimizing compiler with a complete machine checked proof of correctness. The project began at INRIA in 2005, and AbsInt has sold commercial licences since 2015.',
                },
              ],
            },
          ],
        },
        {
          id: 'erlang',
          name: 'Erlang',
          year: 1986,
          era: 'micro',
          kind: 'language',
          origin: 'Sweden',
          summary:
            'Written at Ericsson for telephone exchanges. Lightweight processes, message passing, and code replacement while running.',
          children: [
            {
              id: 'elixir',
              name: 'Elixir',
              year: 2011,
              era: 'modern',
              kind: 'language',
              origin: 'Brazil',
              summary: 'Modern syntax and tooling on the Erlang virtual machine.',
            },
          ],
        },
        {
          id: 'alloy',
          name: 'Alloy',
          year: 1997,
          era: 'modern',
          kind: 'language',
          origin: 'USA',
          summary:
            'A declarative specification language in first order logic from Daniel Jackson’s group at MIT, first released in 1997. Its Alloy Analyzer checks small models of a software design and shows counterexamples.',
        },
        {
          id: 'tla-plus',
          name: 'TLA+',
          year: 1999,
          era: 'modern',
          kind: 'language',
          summary:
            'Leslie Lamport’s language for specifying concurrent and distributed systems in logic and set theory. Later that year Yuan Yu wrote the TLC model checker, which searches a specification for design errors before any code exists.',
        },
        {
          id: 'dafny',
          name: 'Dafny',
          year: 2009,
          era: 'modern',
          kind: 'language',
          origin: 'USA',
          summary:
            'A verification aware language from Microsoft Research: the programmer writes preconditions, postconditions and loop invariants, and the compiler proves them before it emits C#, Java, JavaScript, Go or Python. Rustan Leino built it after his work on ESC/Java and Spec#.',
        },
      ],
    },
    {
      id: 'scripting',
      name: 'Scripting Languages',
      era: 'modern',
      kind: 'group',
      summary: 'Languages that skip the compile step.',
      children: [
        {
          id: 'awk',
          name: 'AWK',
          year: 1977,
          era: 'network',
          kind: 'language',
          origin: 'USA',
          summary: 'A small language for line by line text processing, and an emblem of the Unix tool culture.',
          children: [
            {
              id: 'perl',
              name: 'Perl',
              year: 1987,
              era: 'micro',
              kind: 'language',
              origin: 'USA',
              summary:
                'Text processing and system administration in one language. The glue of the early web.',
              children: [
                {
                  id: 'php',
                  name: 'PHP',
                  year: 1995,
                  era: 'modern',
                  kind: 'language',
                  origin: 'Canada / Denmark',
                  summary:
                    'A server language embedded inside HTML. Much of the web was written in it for a long time.',
                },
                {
                  id: 'ruby',
                  name: 'Ruby',
                  year: 1995,
                  era: 'modern',
                  kind: 'language',
                  origin: 'Japan',
                  summary:
                    'A language that treats programmer happiness as a design criterion. Rails made web development fast.',
                },
                {
                  id: 'cpan',
                  name: 'CPAN',
                  year: 1995,
                  era: 'network',
                  kind: 'concept',
                  summary:
                    'The Comprehensive Perl Archive Network, conceived in 1993 and online since October 1995 to unify scattered Perl archives. It was modelled on the CTAN archive for TeX, and later package indexes such as PyPI are described by comparison with it.',
                },
                {
                  id: 'raku',
                  name: 'Raku',
                  year: 2015,
                  era: 'modern',
                  kind: 'language',
                  summary:
                    'The language begun in 2000 as Perl 6 and first released on 25 December 2015, renamed Raku in 2019. It gave up compatibility with Perl to redesign the language.',
                },
              ],
            },
          ],
        },
        {
          id: 'python',
          name: 'Python',
          year: 1991,
          era: 'modern',
          kind: 'language',
          origin: 'Netherlands',
          summary:
            'Guido van Rossum’s language, putting readability first. Indentation is part of the syntax; today it is the common language of data and machine learning.',
          facts: ['Indentation defines blocks', 'Became the default for scientific computing'],
          children: [
            {
              id: 'matplotlib',
              name: 'Matplotlib',
              year: 2003,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'John D. Hunter’s plotting library for Python, modelled on MATLAB’s plotting commands. SciPy and much of scientific Python draw their charts with it.',
            },
            {
              id: 'scipy',
              name: 'SciPy',
              year: 2001,
              era: 'modern',
              kind: 'concept',
              summary:
                'Travis Oliphant, Eric Jones and Pearu Peterson merged their Python modules into one package in 2001, with optimization, linear algebra, integration, signal processing and differential equation solvers. It is older than NumPy, and now builds on NumPy arrays.',
            },
            {
              id: 'numpy',
              name: 'NumPy',
              year: 2006,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                "Travis Oliphant merged the competing Numarray into Jim Hugunin's Numeric, begun in 1995, and released the result as NumPy in 2006. Large multi-dimensional arrays with fast whole-array operations, under nearly all scientific Python.",
              children: [
                {
                  id: 'pandas',
                  name: 'pandas',
                  year: 2009,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Wes McKinney started it at AQR Capital in 2008 for quantitative work on financial data and got it open sourced in 2009. Tables and time series on top of NumPy, bringing R style data frames to Python.',
                },
                {
                  id: 'scikit-learn',
                  name: 'scikit-learn',
                  year: 2010,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'France',
                  summary:
                    "Began as David Cournapeau's Google Summer of Code project in 2007. Researchers at INRIA took it over and published the first public release in early 2010; it is the standard library for classical machine learning in Python.",
                },
              ],
            },
            {
              id: 'project-jupyter',
              name: 'Project Jupyter',
              year: 2014,
              era: 'modern',
              kind: 'concept',
              summary:
                'Interactive notebooks that mix code, results and prose, spun off from IPython in 2014 and named for Julia, Python and R. The notebook became the standard working surface of data science.',
            },
            {
              id: 'free-threaded-cpython',
              name: 'Free-threaded CPython',
              year: 2024,
              era: 'modern',
              kind: 'concept',
              summary:
                'A build of CPython without the global interpreter lock, so Python threads can run on several cores at once. Sam Gross proposed it in PEP 703, and it shipped as an experimental build of Python 3.13 in October 2024.',
            },
            {
              id: 'pypi',
              name: 'Python Package Index',
              year: 2003,
              era: 'modern',
              kind: 'concept',
              summary:
                'The official repository of third party Python packages, proposed in PEP 301 in October 2002 and launched in 2003. pip installs from it by default, and it held more than 600,000 packages by March 2025.',
            },
            {
              id: 'ruff',
              name: 'Ruff',
              year: 2022,
              era: 'modern',
              kind: 'concept',
              summary:
                'A Python linter and code formatter written in Rust, which its README puts at 10 to 100 times faster than Flake8 and Black. First published on PyPI in August 2022, it is now released by Astral, the company of its author Charlie Marsh.',
            },
            {
              id: 'uv',
              name: 'uv',
              year: 2024,
              era: 'modern',
              kind: 'concept',
              summary:
                'A Python package, environment and project manager written in Rust by Astral and first released on 15 February 2024. It began as a fast replacement for pip and pip-tools and grew into a single tool covering virtual environments, Python versions and project workflows.',
            },
            {
              id: 'mypy',
              name: 'mypy',
              year: 2012,
              era: 'modern',
              kind: 'concept',
              summary:
                'A static type checker for Python, begun in 2012 by Jukka Lehtosalo as a PhD student at the University of Cambridge and borrowing heavily from his earlier language Alore. PEP 484, which gave Python 3.5 its type hints, says it was strongly inspired by mypy.',
              children: [
                {
                  id: 'ty',
                  name: 'ty',
                  year: 2026,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A Python type checker and language server from Astral, the makers of uv and Ruff, written in Rust and built around incremental checking for editors. Version 1.0 came out on 1 December 2026 as an alternative to mypy.',
                },
              ],
            },
          ],
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          year: 1995,
          era: 'modern',
          kind: 'language',
          origin: 'USA',
          summary:
            'Brendan Eich wrote it at Netscape in ten days. Being the browser’s only language made it the most widely deployed runtime in the world.',
          children: [
            {
              id: 'v8',
              name: 'V8',
              year: 2008,
              era: 'modern',
              kind: 'concept',
              origin: 'Denmark',
              summary:
                'The JavaScript engine Google hired Lars Bak to build for Chrome, released as open source on 2 September 2008, the day Chrome launched. It now runs WebAssembly too, and Node.js embeds it outside the browser.',
            },
            {
              id: 'dart',
              name: 'Dart',
              year: 2011,
              era: 'modern',
              kind: 'language',
              origin: 'USA',
              summary:
                'A class based, garbage collected language designed at Google by Lars Bak and Kasper Lund and announced in October 2011 for structured web programming. It compiles to machine code, JavaScript or WebAssembly, and Flutter apps are written in it.',
            },
            {
              id: 'spidermonkey',
              name: 'SpiderMonkey',
              year: 1995,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'The first JavaScript engine, written by Brendan Eich at Netscape and later maintained as open source by Mozilla. It runs JavaScript and WebAssembly in Firefox and is embedded in MongoDB, Adobe Acrobat and GNOME.',
            },
            {
              id: 'temporal-js',
              name: 'Temporal',
              year: 2025,
              era: 'modern',
              kind: 'concept',
              summary:
                'The modern date and time API for JavaScript, with time zones, calendars and exact instants, replacing the Date object copied from Java in 1995. It first shipped in Firefox 139 in May 2025, then in Chrome 144 in January 2026 and Node.js 26 in May 2026.',
            },
            {
              id: 'nodejs',
              name: 'Node.js',
              year: 2009,
              era: 'modern',
              kind: 'concept',
              summary:
                'Took the V8 engine out of the browser and onto the server. One language on both sides.',
            },
            {
              id: 'typescript',
              name: 'TypeScript',
              year: 2012,
              era: 'modern',
              kind: 'language',
              origin: 'USA',
              summary:
                'Adds a compile time type system to JavaScript, and became the default for large front end projects.',
              children: [
                {
                  id: 'typescript-7',
                  name: 'TypeScript 7',
                  year: 2026,
                  era: 'modern',
                  kind: 'language',
                  summary:
                    "Microsoft's native Go port of the TypeScript compiler and language service, released on 8 July 2026. Parallel execution in Go cut full build times roughly tenfold compared with the previous JavaScript implementation.",
                },
              ],
            },
            {
              id: 'eslint',
              name: 'ESLint',
              year: 2013,
              era: 'modern',
              kind: 'concept',
              summary:
                'A static analysis tool that flags problem patterns and style issues in JavaScript code, created by Nicholas C. Zakas and first released on 30 June 2013. Its rules can be configured and custom ones loaded, and with a plugin it also reads JSX and TypeScript.',
              children: [
                {
                  id: 'biome',
                  name: 'Biome',
                  year: 2023,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A Rust-based formatter and linter for web projects, announced on 29 August 2023 as the community fork of Rome. It combines formatting and linting in a single binary with CLI and language server support, replacing separate JavaScript tools.',
                },
              ],
            },
            {
              id: 'coffeescript',
              name: 'CoffeeScript',
              year: 2009,
              era: 'modern',
              kind: 'language',
              summary:
                'A language that compiles to JavaScript, adding Ruby and Python style sugar such as comprehensions and destructuring. Brendan Eich cited it in 2011 as an influence on his thinking about the future of JavaScript.',
            },
            {
              id: 'ecmascript-2015',
              name: 'ECMAScript 2015',
              year: 2015,
              era: 'modern',
              kind: 'language',
              summary:
                'The sixth edition of the JavaScript standard, first called ES6 and finalized in June 2015. It added classes, modules, arrow functions and promises, and a new edition has come out every June since.',
            },
          ],
        },
        {
          id: 'lua',
          name: 'Lua',
          year: 1993,
          era: 'modern',
          kind: 'language',
          origin: 'Brazil',
          summary:
            'A small language designed to be embedded. Common in game engines and networking equipment.',
        },
        {
          id: 'r-language',
          name: 'R',
          year: 1993,
          era: 'modern',
          kind: 'language',
          origin: 'New Zealand',
          summary: 'A language and environment built for statistics and graphics.',
        },
        {
          id: 'julia',
          name: 'Julia',
          year: 2012,
          era: 'modern',
          kind: 'language',
          summary:
            'A dynamic language for numerical and scientific computing, announced on 14 February 2012. Multiple dispatch and just in time compilation let it read like a scripting language and run close to C speed.',
        },
      ],
    },
  ],
}
