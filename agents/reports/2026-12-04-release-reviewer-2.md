# Release reviewer, 2026-12-04 (second run)

Worked in a throwaway worktree from origin/main 5b1efb2. The shared checkout's local `main` still holds two unpushed portrait finder commits (eea66e6, 3c6325f) and cannot fast forward; it was left untouched. `agents/release-reviewer-2026-12-04` already existed, hence the `-2`.

## Reviewed

- `agents/tech-scout-2026-12-04-2` (4664b0e2): approve. Inbox and report only; five entries checked against RFC 8484, FIPS 205, npm, GitHub and Wikipedia.
- `agents/lineage-curator-2026-12-04-2` (86a6efb2): approve. Seven new nodes; all seven checked against RFC 8484, FIPS 205, the Khronos glTF 1.0 press release, GitHub and Wikipedia.

## Conflict check

Every branch approved for its current tip and not yet in main was tested with `git merge-tree --write-tree origin/main origin/<branch>` against 5b1efb2. All eighteen merge cleanly, so none was rejected for a conflict.

## Not reviewed

- `agents/release-reviewer-*` branches carry only review files and are merged by the merger as reports only.
- Branches whose newest review rejects their current tip were not looked at again; their tips have not moved.

## For a human

- The layout precision test (`test/layout.test.ts`, 5e-10 tolerance) keeps blocking curator nodes (esbuild today) and may fail on merged results. It needs code-health or a human.
- The two unpushed portrait finder commits on local main in the shared checkout have never been reviewed.
