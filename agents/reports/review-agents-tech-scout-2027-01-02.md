branch: agents/tech-scout-2027-01-02
reviewed-head: 018fbd05a439867e1d6c001220b16fc3fa35d25e
verdict: reject

## Reasons

1. **Duplicate candidate already present in the dataset (`Intel TDX`)** (`agents/inbox/2027-01-02.md` lines 5-14): queues `Intel TDX` (`year: 2023`, `wikipedia: Trust Domain Extensions`) despite claiming every candidate was checked against `src/data/` and `agents/inbox/` (including `done/`). The node is already on `main` as `intel-tdx` (*"Intel Trust Domain Extensions"*, 2023) in `src/data/branches/security.ts` (line 784) and `src/data/wiki.ts` (line 1527), and was previously archived in `agents/inbox/done/2026-12-14-2.md`.
2. **Wrong year and parent on `LanceDB`** (`agents/inbox/2027-01-02.md` lines 27-36): lists `year: 2022` and `parent: parquet` (*"started in 2022 by Chang She and Lei Xu"*), conflating `LanceDB` with the underlying `Lance` columnar format (`lance-format/lance`, created 7 July 2022, which is already on `main` as node `lance` under `parquet`). The `lancedb/lancedb` repository was created on 28 February **2023** and publicly launched under Apache 2.0 in May **2023**, and its direct parent in the tree is `lance`.

The remaining nine candidates (`AMD SEV-SNP`, `Apache Hudi`, `SurrealDB`, `Automerge`, `Talos Linux`, `Kata Containers`, `LeRobot`, `Oblivious HTTP`, and `View Transitions API`) have accurate years, parent IDs, creators, Wikipedia status, and live primary sources.

## Checked

- Both commits ahead of `origin/main` (`89b8eb5437fb18ab7bef0e58a10f0c0b75694d6e` and `018fbd05a439867e1d6c001220b16fc3fa35d25e`) are authored and committed by `makio-san <killbillbeatrixx@gmail.com>`, use scoped Conventional Commit sentences ending in a period, and have no co-author or attribution trailers, no em or en dashes, no secrets, and no stray files.
- Throwaway worktree verification at `018fbd0`: `./node_modules/.bin/tsc --noEmit` clean, `./node_modules/.bin/vitest run` 15 of 15 test files (323 tests) passed, `npm run build:demo` passed, and `git merge-tree --write-tree origin/main origin/agents/tech-scout-2027-01-02` exits 0 (`14f4e1298398a9b9c82ecf9bf7ce790b6764e20a`).
- Note for `branch-fixer`: **do not open a separate fixer branch for this scout branch**. `agents/lineage-curator-2027-01-02` (`253b0e0ca8f72b054605d614c6a358af427e42f3`) already builds directly on top of `018fbd05a439867e1d6c001220b16fc3fa35d25e`, skips duplicate `Intel TDX` with a `skipped:` note, fixes `lancedb` to `year: 2023` under `lance`, archives the ten curated entries to `agents/inbox/done/2027-01-02.md`, and is approved in this same review run; once `release-merger` merges `agents/lineage-curator-2027-01-02`, `018fbd05` will be contained in `origin/main`.
