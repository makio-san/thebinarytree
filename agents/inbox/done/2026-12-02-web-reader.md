# Web reader inbox, 2026-12-02

Two candidates named in a piece read this morning that the tree lacks. Each name was searched in `src/data` and in the inboxes (open and done, and the open agent branches) first, and the facts below come from the projects' own pages and the Python PEP index, not from the post that led to them. Neither has an English Wikipedia article (Mypy redirects to Python).

## mypy
- year: 2012
- kind: concept
- era: modern
- parent: python
- creators: Jukka Lehtosalo
- wikipedia: none
- summary: A static type checker for Python. Lehtosalo began it in 2012 as a PhD student at the University of Cambridge Computer Laboratory, building on his earlier language Alore, and it later moved to Dropbox. PEP 484, which added type hints to Python 3.5, says it was strongly inspired by mypy, and Lehtosalo is one of its three authors with Guido van Rossum and Lukasz Langa.
- sources: https://mypy-lang.org/about.html, https://peps.python.org/pep-0484/
- confidence: high
- found via: https://astral.sh/blog/ty-1.0
- note: a curator could instead add Python type hints (PEP 484, created 29 September 2014, Python 3.5) as a concept with mypy as its parent tool. The about page also names gradual typing (Siek and Taha) as an influence.

## ty
- year: 2026
- kind: concept
- era: modern
- parent: mypy
- creators: Astral (announced by Charlie Marsh)
- wikipedia: none
- summary: A Python type checker and language server from Astral, the makers of uv and Ruff, written in Rust and built around incremental checking for editors. Version 1.0 was released on 1 December 2026, and Astral says it is now the default type checker at OpenAI.
- sources: https://astral.sh/blog/ty-1.0
- confidence: medium
- found via: https://astral.sh/blog/ty-1.0
- note: only the project's own announcement was opened, so the adoption and speed claims are Astral's. The year is the 1.0 release; a Beta came earlier, and its date was not confirmed. If `mypy` is not added, `python` (with `rust` as the implementation language) is the fallback parent. Its siblings uv and Ruff are not in the tree either.
