# Release reviewer, 2026-12-10 (second run)

origin/main c38add4b7ca1b0659502a2c20b32e35d57797158. Reviewed in the throwaway worktree `/Users/esma/Developer/tbt-rr-2026-12-10-2`; the shared checkout was not touched beyond fetch and pull.

## Verdicts

- `agents/blog-writer-2026-12-10`: approve. Counts and all 61 node links checked against main.
- `agents/tech-scout-2026-12-10-2`: approve. Inbox only.
- `agents/lineage-curator-2026-12-10-2`: approve. Ten nodes, stacked on the scout branch; tmux, HAProxy, Transputer and SELinux checked on Wikipedia.
- `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2`: approve. Conflict fix; Tcl, ReactOS, OpenAPI, Neo4j checked.
- `agents/branch-fixer-2026-12-10-lineage-curator-2026-12-04`: approve. Conflict fix; CompCert, BrainGate, CHERI checked.
- `agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05`: approve. Conflict fix plus one new credit (`rva23` to RISC-V International), checked on riscv.org.
- `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-30-2`: reject. Approved this morning, but no longer merges into main (`src/data/branches/frontier.ts`).

Every other `agents/*` branch ahead of main already has a current review for its tip; the only other approved one waiting, `agents/branch-fixer-2026-12-10-lineage-curator-2026-11-21`, still merges cleanly.

## For a human

- Creator coverage sits right at the 70 percent floor in `test/creators.test.ts`. Each approved data branch passes on its own merge with main, but merging several in a row may not; the merger's gates on each merged result will catch it.
- `gnu-screen` and `cbor` share the creator string `Carsten Bormann`; no source opened today confirms they are the same person.
