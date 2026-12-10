# Web reader inbox, 2026-12-01

Three candidates named in pieces read this morning that the tree lacks. Each name was searched in `src/data` and in the inboxes (open and done) first, and the facts below come from Wikipedia and the projects' own pages, not from the posts that led to them.

## Elm
- year: 2012
- kind: language
- era: modern
- parent: haskell
- creators: Evan Czaplicki
- wikipedia: Elm (programming language)
- summary: A purely functional language for building web interfaces that compiles to JavaScript. Its static types are checked so closely that it promises no runtime errors in practice, and its model, view and update pattern was taken up by Redux. Czaplicki first released it on 30 March 2012, with his thesis on functional reactive GUIs.
- sources: https://en.wikipedia.org/wiki/Elm_(programming_language), https://elm-lang.org/
- confidence: high
- found via: https://rtfeldman.com/roc-0.1.0
- note: Wikipedia gives its family as Haskell and lists Haskell, Standard ML, OCaml and F# as influences, so `ml` would also be a fair parent.

## Hindley-Milner type system
- year: 1969
- kind: concept
- era: integrated
- parent: lambda-calculus
- creators: J. Roger Hindley, Robin Milner, Luis Damas
- wikipedia: Hindley-Milner type system
- summary: A type system that can infer the most general type of a program with no annotations from the programmer. Hindley described it in 1969, Milner found it again with Algorithm W in 1978, and Damas proved the algorithm complete in 1982. It was first built into ML and is the base of type inference in Haskell, OCaml and their descendants.
- sources: https://en.wikipedia.org/wiki/Hindley%E2%80%93Milner_type_system
- confidence: high
- found via: https://rtfeldman.com/roc-0.1.0
- note: the year could also be given as 1978, when Milner's paper made it usable in a language. The `ml` node (1973) names type inference in its summary, so a curator may prefer to hang it there with a 1978 date.

## Open Source AI Definition
- year: 2024
- kind: concept
- era: modern
- parent: open-source-definition
- creators: Open Source Initiative
- wikipedia: Open Source Initiative
- summary: The Open Source Initiative's definition of what makes an AI system open source. Version 1.0, released in October 2024 after two years of drafting, asks for the model's parameters, the full code used to train it and prepare its data, and information about the data detailed enough to build a substantially equivalent system.
- sources: https://opensource.org/ai/open-source-ai-definition, https://en.wikipedia.org/wiki/Open_Source_Initiative
- confidence: high
- found via: https://medium.com/@hirukadeven/open-source-and-open-weight-are-the-same-thing-or-are-they-a253a986ab83
- note: it has no Wikipedia article of its own; the section is in the Open Source Initiative article.
