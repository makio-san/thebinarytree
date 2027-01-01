import type { ComputerDatum } from '../types'

/**
 * The software people write software with, and the agreements that let any of it
 * interoperate.
 */
export const tools: ComputerDatum = {
  id: 'tools',
  name: 'Tools and Standards',
  era: 'network',
  kind: 'group',
  summary:
    'The programs people write programs with, and the agreements without which none of it would interoperate.',
  children: [
    {
      id: 'compilers-tools',
      name: 'Compilers and Build',
      era: 'network',
      kind: 'group',
      summary: 'Turning source into something a machine will run.',
      children: [
        {
          id: 'assembler',
          name: 'Assembler',
          year: 1949,
          era: 'tube',
          kind: 'concept',
          summary: 'The first program written to save people from writing machine code by hand.',
        },
        {
          id: 'linker',
          name: 'Linker and Loader',
          year: 1951,
          era: 'tube',
          kind: 'concept',
          summary:
            'Compile pieces separately and join them later. Without it every change means recompiling everything, which is why it arrived almost immediately.',
        },
        {
          id: 'dragon-book',
          name: 'Parsing Theory',
          year: 1965,
          era: 'integrated',
          kind: 'concept',
          summary:
            'LR and LL parsing turned "write a compiler" from a research project into an engineering task with a known method.',
        },
        {
          id: 'yacc',
          name: 'yacc and lex',
          year: 1975,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Generate a parser from a grammar rather than writing one. A domain specific language for making languages.',
          children: [
            {
              id: 'tree-sitter',
              name: 'Tree-sitter',
              year: 2018,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A parser generator whose parsers update the syntax tree incrementally while the code is being edited, which is what editors need for highlighting and navigation. Max Brunsfeld wrote it at GitHub for the Atom editor, where it shipped in 2018.',
            },
          ],
        },
        {
          id: 'make',
          name: 'make',
          year: 1976,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Rebuild only what changed, decided by file timestamps. Nearly fifty years on, most build systems are still arguing with its model rather than replacing it.',
          children: [
            {
              id: 'cmake',
              name: 'CMake',
              year: 2000,
              era: 'modern',
              kind: 'concept',
              summary:
                'A meta build tool that writes the build files for Make, Ninja, Xcode or Visual Studio from one description. Work began at Kitware in 1999 to build the Insight Toolkit, a medical imaging library, on many platforms, and it was first released in 2000.',
            },
            {
              id: 'bazel',
              name: 'Bazel',
              year: 2015,
              era: 'modern',
              kind: 'concept',
              summary:
                'An open source port of Blaze, the build tool Google began in 2006 for speed and correctness in one very large monorepo. First released in March 2015, with rules written in Starlark, a dialect of Python.',
              children: [
                {
                  id: 'buck2',
                  name: 'Buck2',
                  year: 2023,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'Meta’s open-source, multi-language build system, released in April 2023 as a ground-up Rust rewrite of the original Buck build tool. Using Starlark for build rules, a language-agnostic core engine and Bazel’s Remote Execution API, it delivers fast incremental builds for large monorepos.',
                },
              ],
            },
            {
              id: 'apache-maven',
              name: 'Apache Maven',
              year: 2004,
              era: 'modern',
              kind: 'concept',
              summary:
                'A build tool for Java projects that replaced spelled out build steps with conventions, so only the exceptions need to be written down, and fetches the declared dependencies from shared repositories. Jason van Zyl started it in 2002 as part of Apache Turbine, and version 1.0 came out on 13 July 2004.',
              children: [
                {
                  id: 'gradle',
                  name: 'Gradle',
                  year: 2008,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A build tool that builds on the ideas of Ant and Maven but describes builds in Groovy or Kotlin instead of XML, ordering tasks by a directed acyclic graph and skipping work that is already up to date. First released on 21 April 2008.',
                },
              ],
            },
            {
              id: 'autoconf',
              name: 'Autoconf',
              year: 1991,
              era: 'micro',
              kind: 'concept',
              summary:
                'Begun by David MacKenzie in 1991 for his work at the Free Software Foundation. It writes the configure script that tests the target system and generates the makefile, hence configure, make, make install.',
            },
            {
              id: 'ninja',
              name: 'Ninja',
              year: 2011,
              era: 'modern',
              kind: 'concept',
              summary:
                'A small, fast build system Evan Martin wrote at Google for Chrome and released in 2011. Its files are meant to be generated rather than written by hand, and CMake, Meson and GN all emit them.',
            },
          ],
        },
        {
          id: 'gcc',
          name: 'GCC',
          year: 1987,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A free compiler good enough to build an operating system, which is what made a free operating system possible at all.',
        },
        {
          id: 'valgrind',
          name: 'Valgrind',
          year: 2002,
          era: 'modern',
          kind: 'concept',
          summary:
            'A tool for finding memory errors and leaks in Linux programs, first released on 27 July 2002. It grew into a general framework for dynamic analysis tools such as checkers and profilers.',
        },
        {
          id: 'llvm',
          name: 'LLVM',
          year: 2003,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A compiler as a reusable library around a typed intermediate representation. Swift, Rust, Clang and most new languages start here rather than from scratch.',
          children: [
            {
              id: 'clang',
              name: 'Clang',
              year: 2007,
              era: 'modern',
              kind: 'concept',
              summary:
                'A C and C++ front end built for tooling, with error messages that tell you what to do. It raised the bar for every compiler.',
            },
            {
              id: 'wasm',
              name: 'WebAssembly',
              year: 2017,
              era: 'modern',
              kind: 'concept',
              summary:
                'A portable, sandboxed binary instruction format. Compiled languages in the browser at near-native speed, and increasingly outside it.',
              children: [
                {
                  id: 'cranelift',
                  name: 'Cranelift',
                  year: 2016,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A compiler backend written in Rust that turns a target independent representation into machine code, aiming for short compile times. Started in 2016 as Cretonne, it is now developed by the Bytecode Alliance.',
                },
                {
                  id: 'wasi',
                  name: 'WASI',
                  year: 2019,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'The WebAssembly System Interface, a portable set of system calls that lets WebAssembly run outside the browser. Mozilla announced the standardization effort in March 2019.',
                },
                {
                  id: 'wasm-3',
                  name: 'WebAssembly 3.0',
                  year: 2025,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'The third version of the standard, declared complete on 17 September 2025. It added a 64 bit address space, several memories per module, garbage collected types, typed references, tail calls and exception handling, which let languages such as Java, Kotlin and Dart compile to it.',
                },
              ],
            },
            {
              id: 'mlir',
              name: 'MLIR',
              year: 2019,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A compiler framework with many levels of intermediate representation, begun at Google in 2018 for TensorFlow and released as part of LLVM in 2019. Domain specific compilers define their own dialects in it and lower them step by step toward machine code.',
            },
          ],
        },
        {
          id: 'lint',
          name: 'Lint',
          year: 1978,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Stephen C. Johnson wrote it at Bell Labs in 1978 to flag suspicious C that the compiler would happily accept, while Unix was being ported to new machines. Every later linter is named after it.',
          children: [
            {
              id: 'fuzzing',
              name: 'Fuzzing',
              year: 1988,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Testing a program by feeding it random or malformed input and watching for crashes. Barton Miller named it in a 1988 class project at the University of Wisconsin, where it crashed a quarter to a third of the Unix utilities tried, and fuzzers such as AFL later turned up bugs like Shellshock.',
            },
          ],
        },
        {
          id: 'ssa-form',
          name: 'Static Single-Assignment Form',
          year: 1988,
          era: 'micro',
          kind: 'concept',
          summary:
            'A compiler intermediate representation in which every variable is assigned exactly once, which makes many optimizations simpler. Worked out at IBM in the 1980s and named by Rosen, Wegman and Zadeck in 1988, it is used inside LLVM and GCC.',
        },
      ],
    },
    {
      id: 'editors',
      name: 'Editors and Typesetting',
      era: 'network',
      kind: 'group',
      summary: 'Where the text actually gets written.',
      children: [
        {
          id: 'ed',
          name: 'ed',
          year: 1969,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A line editor for a teletype, where showing the file cost paper. Its command language survives in sed, grep and vi.',
          children: [
            {
              id: 'grep',
              name: 'grep',
              year: 1973,
              era: 'network',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A command that prints lines matching a regular expression. Thompson took the regular expression code out of ed to make it, and it first shipped in Version 4 Unix. McIlroy called it the prototypical software tool.',
            },
          ],
        },
        {
          id: 'vi',
          name: 'vi',
          year: 1976,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A visual editor for a slow terminal, which is why it separates moving from typing. Still installed on essentially every Unix machine.',
          children: [
            {
              id: 'vim',
              name: 'Vim',
              year: 1991,
              era: 'modern',
              kind: 'concept',
              origin: 'Netherlands',
              summary: 'vi extended, and the modal editing model that refuses to die.',
              children: [
                {
                  id: 'neovim',
                  name: 'Neovim',
                  year: 2014,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A fork of Vim started in 2014 by Thiago de Arruda to rework its old code. It added Lua scripting, asynchronous I/O, a built in terminal and Language Server Protocol support.',
                },
              ],
            },
          ],
        },
        {
          id: 'emacs',
          name: 'Emacs',
          year: 1976,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary:
            'An editor that is really a Lisp environment with a text buffer. The opposite bet from vi: extend everything rather than do one thing.',
        },
        {
          id: 'tex',
          name: 'TeX',
          year: 1978,
          era: 'micro',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Donald Knuth wrote it because he could not bear how his own books were being typeset. Still the standard for mathematics, and famously close to bug free.',
          facts: ['Version numbers converge on pi'],
          children: [
            {
              id: 'latex',
              name: 'LaTeX',
              year: 1984,
              era: 'micro',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Leslie Lamport’s macros on top of TeX, written at SRI International in the early 1980s, so authors mark up structure and TeX handles the layout. Most mathematics and computer science papers are still written in it.',
              children: [
                {
                  id: 'typst',
                  name: 'Typst',
                  year: 2023,
                  era: 'modern',
                  kind: 'language',
                  origin: 'Germany',
                  summary:
                    'A markup based typesetting system meant to be as capable as LaTeX and much easier to learn. It began as two master’s theses at TU Berlin, and its compiler was released as open source in March 2023.',
                },
              ],
            },
          ],
        },
        {
          id: 'sublime-text',
          name: 'Sublime Text',
          year: 2008,
          era: 'modern',
          kind: 'concept',
          summary:
            'A cross platform code editor with a minimal interface, extended with plugins written in Python. Version 1.0 came out for Windows on 18 January 2008.',
        },
        {
          id: 'vscode',
          name: 'Visual Studio Code',
          year: 2015,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A web technology editor that became the default. The Language Server Protocol it introduced decoupled language support from the editor.',
          children: [
            {
              id: 'language-server-protocol',
              name: 'Language Server Protocol',
              year: 2016,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A JSON-RPC protocol between an editor and a language server that supplies completion, errors and refactoring, so one server can serve every editor. It began in Visual Studio Code, and in 2016 Microsoft, Red Hat and Codenvy agreed to standardise it.',
            },
            {
              id: 'cursor',
              name: 'Cursor',
              year: 2023,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'An AI-first code editor forked from Visual Studio Code by Anysphere and launched in 2023. It embeds large language models directly into the editor for codebase-wide chat and multi-file edits; SpaceX acquired Anysphere in August 2026 and renamed the app Grok Build on 30 November 2026.',
            },
          ],
        },
        {
          id: 'wordstar',
          name: 'WordStar',
          year: 1978,
          era: 'personal',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Rob Barnaby’s word processor for CP/M, published by MicroPro. It dominated microcomputers in the early and mid 1980s until WordPerfect overtook it from 1985.',
        },
        {
          id: 'intellij-idea',
          name: 'IntelliJ IDEA',
          year: 2001,
          era: 'modern',
          kind: 'concept',
          summary:
            'A Java IDE from JetBrains whose first version came out in January 2001, one of the first with deep code navigation and refactoring built in. It is also offered as an Apache licensed community edition.',
        },
        {
          id: 'zed',
          name: 'Zed',
          year: 2023,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A GPU accelerated, multiplayer code editor written in Rust by Nathan Sobo, Antonio Scandurra and Max Brunsfeld after their work on Atom and Tree-sitter. Released in public beta in March 2023 and open sourced on 24 January 2024, it renders its interface with the custom GPUI framework.',
        },
      ],
    },
    {
      id: 'version-control',
      name: 'Version Control',
      era: 'network',
      kind: 'group',
      summary: 'Keeping the history of a change, and merging two of them.',
      children: [
        {
          id: 'sccs',
          name: 'SCCS',
          year: 1972,
          era: 'network',
          kind: 'concept',
          origin: 'USA',
          summary: 'The first version control system: revisions of a single file, with locking.',
          children: [
            {
              id: 'rcs',
              name: 'RCS',
              year: 1982,
              era: 'micro',
              kind: 'concept',
              summary: 'Faster deltas, still one file at a time.',
              children: [
                {
                  id: 'cvs',
                  name: 'CVS',
                  year: 1990,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'RCS extended to a whole project with concurrent edits. It made open source collaboration at a distance practical.',
                  children: [
                    {
                      id: 'subversion',
                      name: 'Subversion',
                      year: 2000,
                      era: 'modern',
                      kind: 'concept',
                      summary: 'CVS done properly: atomic commits, and directories under version control.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'bitkeeper',
          name: 'BitKeeper',
          year: 1998,
          era: 'modern',
          kind: 'concept',
          summary:
            'Distributed version control, used by the Linux kernel until its licence became a problem. That problem produced Git.',
          children: [
            {
              id: 'fossil-scm',
              name: 'Fossil',
              year: 2007,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'A distributed version control system with a bug tracker, wiki and web interface built in, all kept in one SQLite database. D. Richard Hipp began it in 2007 to manage SQLite, which moved to it from CVS in August 2009.',
            },
            {
              id: 'git',
              name: 'Git',
              year: 2005,
              era: 'modern',
              kind: 'concept',
              origin: 'Finland / USA',
              summary:
                'Written in ten days when the kernel lost BitKeeper. A content-addressed object store with history as a graph, which made branching cheap and therefore normal.',
              facts: ['Every commit is named by the hash of its content', 'Branching costs nothing'],
              children: [
                {
                  id: 'jujutsu',
                  name: 'Jujutsu',
                  year: 2019,
                  era: 'modern',
                  kind: 'concept',
                  summary:
                    'A version control system that keeps its commits in Git repositories but treats the working copy as a real commit and records every operation, so any mistake can be undone. Martin von Zweigbergk started it as a hobby project in late 2019, and it grew into a full time project at Google.',
                },
                {
                  id: 'github',
                  name: 'GitHub',
                  year: 2008,
                  era: 'modern',
                  kind: 'concept',
                  origin: 'USA',
                  summary:
                    'Git plus a social layer. The pull request turned reviewing a change into the unit of collaboration.',
                },
              ],
            },
            {
              id: 'mercurial',
              name: 'Mercurial',
              year: 2005,
              era: 'modern',
              kind: 'concept',
              summary: 'Started the same week as Git, for the same reason, with a gentler interface.',
            },
          ],
        },
      ],
    },
    {
      id: 'issue-tracking',
      name: 'Issue Tracking',
      era: 'modern',
      kind: 'group',
      summary: 'A list of what is broken, who said so, and who is fixing it.',
      children: [
        {
          id: 'bugzilla',
          name: 'Bugzilla',
          year: 1998,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A web based bug tracker that Terry Weissman wrote in 1998 for the new Mozilla project, released as open source by Netscape that August. Mozilla, the Linux kernel, FreeBSD and many others still use it.',
          children: [
            {
              id: 'jira',
              name: 'Jira',
              year: 2002,
              era: 'modern',
              kind: 'concept',
              summary:
                'Atlassian’s issue tracker, launched in 2002 for software developers and later widened to agile project management. The name is cut from Gojira, the nickname Atlassian developers gave the Bugzilla they used before it.',
            },
          ],
        },
      ],
    },
    {
      id: 'encoding',
      name: 'Encoding and Standards',
      era: 'transistor',
      kind: 'group',
      summary: 'Agreements about what the bits mean.',
      children: [
        {
          id: 'baudot',
          name: 'Baudot Code',
          year: 1870,
          era: 'mechanical',
          kind: 'concept',
          origin: 'France',
          summary: 'Five bits per character for the telegraph, and the ancestor of every character set since.',
        },
        {
          id: 'ascii',
          name: 'ASCII',
          year: 1963,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Seven bits, 128 characters, and enough agreement that two machines could exchange text at all. Its lack of anything but English shaped computing for forty years.',
          children: [
            {
              id: 'cangjie',
              name: 'Cangjie Input Method',
              year: 1976,
              era: 'personal',
              kind: 'concept',
              summary:
                'A structural input method invented by Chu Bong-Foo in 1976 to enter Chinese characters on a standard QWERTY keyboard by breaking them into 24 graphical radicals. He released the patent in 1982 into the public domain, helping bring Chinese text into personal computing.',
            },
          ],
        },
        {
          id: 'ebcdic',
          name: 'EBCDIC',
          year: 1964,
          era: 'integrated',
          kind: 'concept',
          origin: 'USA',
          summary:
            'IBM’s incompatible alternative, derived from punched card codes. Still alive on mainframes, and still a source of conversion bugs.',
        },
        {
          id: 'unicode',
          name: 'Unicode',
          year: 1991,
          era: 'modern',
          kind: 'concept',
          summary:
            'One code point per character for every script. It ended the era where opening a file in the wrong country produced gibberish.',
          children: [
            {
              id: 'utf-8',
              name: 'UTF-8',
              year: 1992,
              era: 'modern',
              kind: 'concept',
              origin: 'USA',
              summary:
                'Designed by Thompson and Pike on a diner placemat. Backwards compatible with ASCII, self-synchronising, and now how almost all text is stored.',
              facts: ['ASCII text is already valid UTF-8'],
            },
          ],
        },
        {
          id: 'ieee-754',
          name: 'IEEE 754',
          year: 1985,
          era: 'micro',
          kind: 'concept',
          summary:
            'One definition of floating point arithmetic, including what happens at the edges. Before it, the same program gave different answers on different machines.',
        },
        {
          id: 'posix',
          name: 'POSIX',
          year: 1988,
          era: 'micro',
          kind: 'concept',
          summary:
            'A standard for what a Unix must provide, so source could move between them. The reason "Unix-like" means anything.',
        },
        {
          id: 'iso-8601',
          name: 'ISO 8601',
          year: 1988,
          era: 'micro',
          kind: 'concept',
          summary:
            'Dates written largest unit first, so lexical order is chronological order. A small standard that removes a whole class of bug.',
        },
        {
          id: 'json',
          name: 'JSON',
          year: 2001,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'A subset of JavaScript literals used as a data format. It won over XML by being small enough to read and write by hand.',
          children: [
            {
              id: 'cbor',
              name: 'CBOR',
              year: 2013,
              era: 'modern',
              kind: 'concept',
              summary:
                'Concise Binary Object Representation, a binary format loosely based on JSON and published as RFC 7049 in October 2013. It is a data layer of CoAP for small devices and of the protocol FIDO2 security keys speak.',
            },
            {
              id: 'jwt',
              name: 'JSON Web Token',
              year: 2010,
              era: 'modern',
              kind: 'concept',
              summary:
                'A compact, URL safe format for claims carried as JSON and signed or encrypted, so a server can hand a client proof that something is true. First published as a draft in December 2010, it became RFC 7519 in May 2015.',
            },
            {
              id: 'json-schema',
              name: 'JSON Schema',
              year: 2009,
              era: 'modern',
              kind: 'concept',
              summary:
                'A declarative vocabulary and specification for annotating and validating JSON documents, first submitted as an IETF draft by Kris Zyp in December 2009. It underpins OpenAPI definitions, configuration validation and structured tool schemas across web APIs and AI agents.',
            },
          ],
        },
        {
          id: 'yaml',
          name: 'YAML',
          year: 2001,
          era: 'modern',
          kind: 'concept',
          summary:
            'A data format that marks nesting with indentation instead of brackets, first proposed by Clark Evans in May 2001 and designed with Ingy döt Net and Oren Ben-Kiki. It became the usual format for configuration files, from CI pipelines to Kubernetes.',
          children: [
            {
              id: 'toml',
              name: 'TOML',
              year: 2013,
              era: 'modern',
              kind: 'concept',
              summary:
                "A minimal configuration file format that Tom Preston-Werner started in February 2013 to pin down the loose INI style. Rust's Cargo.toml and Python's pyproject.toml are written in it.",
            },
            {
              id: 'pkl',
              name: 'Pkl',
              year: 2024,
              era: 'modern',
              kind: 'language',
              origin: 'USA',
              summary:
                'A programmable configuration language created by Apple and released as open source at version 0.25 on 1 February 2024. It combines static type checking and validation rules with output generation to formats such as JSON, YAML and property lists.',
            },
            {
              id: 'cue',
              name: 'CUE',
              year: 2019,
              era: 'modern',
              kind: 'language',
              summary:
                'An open-source data validation and configuration language created by Marcel van Lohuizen and introduced in 2019, drawing on Google’s GCL configuration language for Borg. Merging types and values into a single lattice via graph unification, it replaces inheritance for schema validation, templating and large-scale configuration.',
            },
          ],
        },
        {
          id: 'protocol-buffers',
          name: 'Protocol Buffers',
          year: 2001,
          era: 'modern',
          kind: 'concept',
          origin: 'USA',
          summary:
            'Google’s compact binary format for structured data, described once in a schema and compiled into code for each language. Used inside Google from early 2001 and released as open source in July 2008.',
          children: [
            {
              id: 'apache-thrift',
              name: 'Apache Thrift',
              year: 2007,
              era: 'modern',
              kind: 'concept',
              summary:
                'An interface definition language and binary RPC protocol developed at Facebook, described in an April 2007 paper and an Apache project since 2008. It generates client and server code for dozens of languages from one service definition.',
            },
            {
              id: 'capn-proto',
              name: 'Cap’n Proto',
              year: 2013,
              era: 'modern',
              kind: 'concept',
              summary:
                'A serialization format and RPC system by Kenton Varda, the former maintainer of Protocol Buffers, laid out so data can be used straight from the wire. Announced on 1 April 2013, it reached version 1.0 in July 2023.',
            },
            {
              id: 'flatbuffers',
              name: 'FlatBuffers',
              year: 2014,
              era: 'modern',
              kind: 'component',
              summary:
                'A cross-platform serialization library created by Wouter van Oortmerssen at Google and open sourced in June 2014. It lets applications read structured binary data directly from buffers without an unpacking or parsing step, making it standard in games and TensorFlow Lite models.',
            },
          ],
        },
      ],
    },
  ],
}
