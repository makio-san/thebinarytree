# Lineage curator, 2026-12-12

Branch `agents/lineage-curator-2026-12-12`, cut from `agents/tech-scout-2026-12-12` because that scout run is not on `main` yet.

## What I did

Every older inbox file on `main` is either already processed on an open curator or fixer branch, or holds only skipped entries, so this run took the one file nobody had claimed: `agents/inbox/2026-12-12.md`. All ten entries were confirmed and added.

| Node | Parent | Year | Source opened |
| --- | --- | --- | --- |
| `groq-lpu` | `tpu` | 2016 | Wikipedia: Groq |
| `aws-trainium` | `tpu` | 2020 | TechCrunch 1 Dec 2020, AWS What's New Oct 2022, Wikipedia: Annapurna Labs |
| `fossil-scm` | `bitkeeper` | 2007 | Wikipedia: Fossil (software), fossil-scm.org history page |
| `redox-os` | `minix` | 2015 | Wikipedia: Redox (operating system) |
| `confidential-computing` | `tpm` | 2017 | Wikipedia: Confidential computing, Azure blog |
| `reproducible-builds` | `debian` | 2013 | Wikipedia: Reproducible builds |
| `backside-power-delivery` | `gaafet` | 2026 | Wikipedia: Backside power delivery and Panther Lake, Motley Fool 21 Jan 2026 |
| `gddr-sdram` | `dram` | 1998 | Wikipedia: GDDR SDRAM |
| `lpddr` | `dram` | 2006 | Wikipedia: LPDDR |
| `co-packaged-optics` | `infiniband` | 2026 | Wikipedia: Co-packaged optics |

All ten Wikipedia titles resolve (one batched query, no redirects). Creators added for `groq-lpu`, `fossil-scm` and `redox-os`; the other seven are company or industry efforts with no individuals in the sources, so they have none.

## Changes from the inbox

- Backside power delivery is dated 2026, not 2025: Panther Lake, the first product with PowerVia, launched at CES in January 2026.
- Confidential computing hangs under `tpm`, not `intel-sgx`. Under SGX it was the only node at depth sixteen and broke `spike propagation > reaches the root first and the tips last`.
- Fossil hangs under `bitkeeper` beside Git, not under Git, which it does not descend from.

## Tests

Two tests went red with the new nodes and are green now:

- The spike test, fixed by the parent change above.
- `credits most of what is not a group heading` (more than 70 percent of non-group nodes credited). `main` sits right at the line (934 of 1334), so seven uncredited nodes pushed it to 0.697. I credited four existing nodes from their Wikipedia articles, opened today: `mariadb` (Michael Widenius), `flickr` (Stewart Butterfield, Caterina Fake), `lets-encrypt` (Josh Aas, Eric Rescorla, Peter Eckersley, J. Alex Halderman), `clickhouse` (Alexey Milovidov). It is now 941 of 1344 with this branch, 70.01 percent.

`tsc --noEmit` clean, `vitest run` 248 of 248.

## For a human

- The creator ratio is at the line on `main`. Every curator branch that adds uncredited hardware or standards nodes will trip it, and merges of several such branches together may too. Either the portrait or fact-checking agents credit more existing nodes, or the threshold is reconsidered.
- The spike test fails for any node at depth sixteen. The Intel chain in `processors.ts` (down to `intel-sgx` and `rdrand` at fifteen) is at the limit.
- Like every curator branch, this one adds lines to `wiki.ts` and `creators.ts`. I put them after `cerebras-wse` rather than at the end of each table to make conflicts with other open branches less likely.
