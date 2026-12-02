branch: agents/lineage-curator-2026-12-03
reviewed-head: c9a90dede3bdfe552d676a9e3c729c7e4e39c0da
verdict: approve

## Reasons

Adds `mypy` (2012, parent `python`, Jukka Lehtosalo) and `ty` (2026, parent `mypy`, Astral) from the web reader inbox, which it moves to `done/`, plus its report. The branch is built on `agents/web-reader-2026-12-02` and carries its two commits, which I approved separately at the same tips.

## Checked

- Gates: type check, 188 tests and the demo build pass on the tip in a throwaway worktree; it merges cleanly into origin/main 5b05343; every commit is by makio-san <killbillbeatrixx@gmail.com> with a scoped Conventional Commit message; no Claude trailer or co-author; no em or en dashes, secrets or stray files in the diff. (188 tests; node count 1219.)
- mypy: year, creator and Cambridge and Alore details confirmed on mypy-lang.org/about.html; the PEP 484 sentence confirmed on peps.python.org/pep-0484.
- ty: 1 December 2026 release, Rust, language server, incremental checking, uv and Ruff all confirmed on astral.sh/blog/ty-1.0. The post names no individual designers, so crediting Astral is fair, and `creators.ts` already has organisation entries (powerpc, sql-server).
- Parent: the Astral post calls ty an alternative to mypy, Pyright and Pyrefly, not a fork. Placing it under mypy as the next Python type checker is an acceptable lineage reading and the summary says "an alternative to mypy", so it does not claim descent. Flagged in the curator report too.
- Text is clean UTF-8, no mojibake.
