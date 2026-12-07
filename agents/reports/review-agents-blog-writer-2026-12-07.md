branch: agents/blog-writer-2026-12-07
reviewed-head: 1a80660631e5d62205bd56fd03e47a5b1f7e321b
verdict: approve

## Reasons

The post states only what is on main, counts match the data module, and the tone is plain.

## Checked

- One commit by makio-san, scoped Conventional Commit, no trailer or attribution. Adds only the post and its report. No em or en dashes.
- Type check clean, 216 of 216 tests and the demo build pass in a throwaway worktree. Merges cleanly into origin/main 6c1da40828182d290cfe8af28be04ca5755f91bd.
- Counts: `scripts/og-counts.ts --json` on main gives 1,226 nodes and 20 lineages; the 3 December post says 1,217, so nine added. The diff of `src/data` from e12bdee to main adds exactly the nine named nodes; the Year 2000 problem node was dropped before it ever reached main, so "nothing was removed" holds. `portraits.ts` gains 24 entries and loses none.
- Every claim checked against the node text on main: M-PESA under SMS (Safaricom and Vodafone, Kenya, March 2007, PIN secured texts, shop agents); WeChat beside WhatsApp (Tencent, 2011, super app, one billion monthly users in 2018); TLA+ (Lamport, 1999, TLC); mypy (2012, Lehtosalo, Cambridge, PEP 484); ty under mypy (Astral, Rust, 1.0 on 1 December 2026); PlayStation 3 and 4; Qiskit under ibm-quantum; Figma (September 2016); DynaTAC, Toshiba T1100, Psion Organiser, Psion Series 5, Nokia 9000, iPad, Nokia 3310 (126 million) and Raspberry Pi (75 million by March 2026, in its facts list). All match.
- No photos, so no licence to check.
