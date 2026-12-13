# Branch fixer, 2026-12-08

`origin/main` is `b8e3b9b`. It now carries `a432a01` (`test/layout.test.ts` checks link lengths to eight places), which was the blocker for the conflict branches the last runs left. Every rejected tip on origin still matches its `reviewed-head`. The only new rejection since the last run is `agents/tech-scout-2026-12-07-2`, from `agents/release-reviewer-2026-12-07-2`. I worked in separate worktrees branched from origin and did not touch the shared checkout.

## Fixed (merge of main after a conflict, oldest first, three per run)

### agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (`4f88415`), on `agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21`

- Review: does not merge into main; conflict in `src/data/branches/peripherals.ts`.
- Change (`929ef2c`): both sides only added a top level child of the peripherals branch, the branch `thunderbolt`, main the `buses` group (PCI, PCI Express, CXL, UCIe, USB, USB4, USB Power Delivery). Kept both, `thunderbolt` first, nothing dropped, no id repeated. Thunderbolt stays where the branch put it; it could also sit under `buses`, which is a curator's call, not a conflict fix.

### agents/lineage-curator-2026-11-30-2 (`7f3748c`), on `agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2`

- Review: does not merge into main; conflicts in `frontier.ts`, `operating-systems.ts`, `creators.ts` and `wiki.ts`.
- Change (`a75aabf`): every conflict was two sides adding entries at the same spot. Kept both everywhere: `gpt-2` beside main's `mistral-ai`; `hopfield-network` beside main's `support-vector-machine` (git had interleaved the two nodes' fields, so I rebuilt them as two whole nodes); `tizen` and `nix` beside main's `webos`, `gnome`, `kde` and `alpine-linux`; both blocks of creators and Wikipedia titles. Neither side lost a line against its own version, and the type check would reject a repeated key.

### agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2 (`1d02690`), on `agents/branch-fixer-2026-12-08-branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`

- Review: does not merge into main; conflict in `frontier.ts` (main has since also touched `agents/inbox/2026-11-24.md`).
- Change (`4347d6d`): `seti-at-home` from the branch and `infiniband` from main are both kept under `beowulf`. In the inbox file the branch had removed the Mach, seL4, IRC and SHRDLU entries because it added them as nodes; main had since added notes to the Mach and seL4 entries (`769b3d1`). I kept the branch side, since the entries are processed. Those notes are worth a look by the reviewer: Wikipedia says Mach replaced the BSD kernel, so `bsd` may be a closer parent than `unix`, where the branch placed `mach`; and the seL4 paper names Gerwin Klein, Kevin Elphinstone and Gernot Heiser as its first authors, while the branch's `sel4` has no creators.

Each of the three: `tsc --noEmit` clean, `vitest run` 221 of 221, and `git merge-tree` with `origin/main` is clean. The first two merge into main together and stay green; the third then conflicts with them in `networks.ts` and `peripherals.ts` (sibling additions again), so whichever lands last will need one more merge of main.

## Left

- Cap of three per run reached. Still rejected only for a conflict, for the next run: `agents/lineage-curator-2026-12-01-2`, `agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02`, `agents/lineage-curator-2026-12-04`.
- `agents/tech-scout-2026-12-07-2` (new): two clauses to drop, OpenVPN "the common open VPN before WireGuard" and Qt "KDE was built on it". Not reached because of the cap. The review notes that `agents/lineage-curator-2026-12-07-2`, approved and containing this branch, already leaves both clauses out of the nodes.
- `agents/preview-refresher-2026-12-03` and `agents/preview-refresher-2026-12-04`: superseded, as earlier reports say.

## Skipped

- Already in main: `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`, `agents/lineage-curator-2026-11-22`, `agents/lineage-curator-2026-11-25-2`, `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-12-03-2`, `agents/web-reader-2026-12-03`, `agents/web-reader-2026-12-05`, `agents/tech-scout-2026-12-06`, `agents/web-reader-2026-12-07`.
- Contained in a fixer branch that is not rejected: `agents/lineage-curator-2026-11-29`, `agents/lineage-curator-2026-11-29-2`, `agents/lineage-curator-2026-12-05`, `agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05`, `agents/lineage-curator-2026-12-05-2`, `agents/lineage-curator-2026-12-06`, `agents/tech-scout-2026-12-06-2`, `agents/tech-scout-2026-12-07`.
- Contained in a fixer branch rejected only for a conflict: `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`, `agents/lineage-curator-2026-12-02`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- This report is committed only on `agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21`.
