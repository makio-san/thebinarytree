branch: agents/blog-writer-2026-12-08
reviewed-head: cf2682573f859fbf53478ae023c7f3769a2c0634
verdict: reject

## Reason

One wrong number in the post. `blog/2026-12-08-old-languages-and-new-plumbing.md` says "The other twelve nodes are parts most people never see." The period added 23 nodes: ten languages and thirteen others (the ten under "The layers underneath" plus Proton, OpenXR and Delta Lake under "The rest"). Twelve matches neither count.

## Fix

Change "The other twelve nodes" to "The other thirteen nodes" (or reword the section opener so it does not give a number). Nothing else needs to change.

## Checked and fine

- Type check, 230 of 230 tests and the demo build pass in a throwaway worktree; merges cleanly into origin/main d50820ac1dff22d0872a56a5c62ce3a846cac268.
- Two commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes; only the post and the report changed.
- Node set compared between 1a80660 (the 7 December post) and the branch: 1,226 to 1,249 nodes, 20 lineages, 23 added, none removed; `scripts/og-counts.ts --json` gives 1,249 and 20.
- Every linked node exists. Facts checked against main's summaries: Encrypted Client Hello (RFC 9849, March 2026), AMD 3D V-Cache (64 MB, Ryzen 7 5800X3D, April 2022), USB Power Delivery (July 2012, 100 then 240 watts), UEFI (Unified EFI Forum, July 2005), Proton (August 2018), ARM TrustZone (ARM1176, 2004), MLIR, ACME (RFC 8555, March 2019), Raku, Self, Modula-3. All match.
- The search change it mentions is on main as 0408dbf `fix(search): rank an exact name above shallow nodes that only contain the letters.`
- No photos, plain tone.
