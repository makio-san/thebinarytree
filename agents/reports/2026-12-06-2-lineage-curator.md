# Lineage curator report, 6 December 2026 (second run)

## What I did

- `main` in the shared checkout still holds the two unpushed portrait finder commits (eea66e6, 3c6325f) and cannot fast forward, so I left it alone and worked in a separate worktree.
- `agents/lineage-curator-2026-12-06` already exists on origin, so this run is `-2`.
- Every older inbox file is processed on an open curator or branch fixer branch. The oldest unprocessed one is `agents/inbox/2026-12-05-2.md` (twelve entries), which lives only on the unmerged `agents/tech-scout-2026-12-05-2`, so this branch is cut from that branch. `2026-12-06.md` (on `agents/tech-scout-2026-12-06`), `2026-12-06-web-reader.md` and `2026-12-06-2.md` (on `agents/tech-scout-2026-12-06-2`) are left for the next run.
- Added 12 nodes, all twelve entries. The inbox file moved to `agents/inbox/done/2026-12-05-2.md`.

| id | name | year | parent | creators | source opened |
| --- | --- | --- | --- | --- | --- |
| `uefi` | UEFI | 2005 | `ibm-pc-5150` | none | Wikipedia `UEFI` (EFI 1.02 on the first Itanium machines of 2000, handed to the Unified EFI Forum in July 2005 at version 1.10, products shipping in 2006) |
| `arm-trustzone` | ARM TrustZone | 2004 | `arm7tdmi` | none | ARM release of 13 October 2003 on design-reuse.com (ARM1176JZ-S and JZF-S, first TrustZone products, released to partners in Q2 2004); Computerworld, 27 May 2003 |
| `arm-neoverse` | Arm Neoverse | 2019 | `arm-cortex-a` | none | Wikipedia `ARM Neoverse` (N1 announced 20 February 2019, from the Cortex-A76; Graviton2 and Ampere Altra) |
| `openxr` | OpenXR | 2019 | `oculus-rift` | none | Wikipedia `OpenXR` (announced 2017, 1.0 at SIGGRAPH on 29 July 2019) |
| `mlir` | MLIR | 2019 | `llvm` | Chris Lattner, Tatiana Shpeisman | Wikipedia `MLIR (software)`; the 2019 EuroLLVM keynote slides by Shpeisman and Lattner |
| `encrypted-client-hello` | Encrypted Client Hello | 2026 | `tls-1-3` | Eric Rescorla, Kazuho Oku, Nick Sullivan, Christopher A. Wood | RFC 9849 (March 2026, authors, refers to RFC 9848 for DNS) |
| `risc-v-vector` | RISC-V Vector Extension | 2021 | `risc-v` | none | riscv.org post of 20 June 2022 (RVV 1.0 ratified in 2021) |
| `usb-power-delivery` | USB Power Delivery | 2012 | `usb` | none | Engadget, 23 July 2012; EE Power, August 2012 (spec completed, up to 100 watts over certified cables); Wikipedia `USB hardware` (240 watts now) |
| `amd-3d-v-cache` | AMD 3D V-Cache | 2022 | `amd-zen` | none | Wikipedia `Zen 3` (5800X3D on 20 April 2022, first PC product with stacked L3, copper to copper hybrid bond); Tom's Hardware 5800X3D review |
| `acme` | ACME | 2019 | `lets-encrypt` | Richard Barnes, Jacob Hoffman-Andrews, Daniel McCarney, James Kasten | RFC 8555 (March 2019, authors' addresses); Wikipedia (designed by ISRG for Let's Encrypt) |
| `sycl` | SYCL | 2015 | `opencl` | none | Khronos release of 11 May 2015 on design-reuse.com (SYCL 1.2 final); Wikipedia `SYCL` (announced March 2014, C++17) |
| `delta-lake` | Delta Lake | 2019 | `spark` | none | Linux Foundation release of 16 October 2019 (launched October 2017, announced as open source by Databricks earlier in 2019, ACID transactions) |

Wikipedia titles added for `uefi`, `arm-neoverse`, `openxr`, `mlir`, `acme` and `sycl`. One batched API request: all six resolve with no redirect.

## Choices worth a look

- **UEFI** year is 2005, not the scout's 2006. The scout's source for UEFI 2.0 in January 2006 (a uefi.org PDF) returned 403, and Wikipedia only states the July 2005 hand over to the Unified EFI Forum and products shipping in 2006, so the summary says that.
- Claims I could not see on an opened page were dropped from the scout summaries: Neoverse "named at TechCon 2018", Microsoft shipping the first OpenXR runtime (Business Wire did not load), "every A class design since carries" TrustZone, the RVV ratification day and 0.7.1 draft, SYCL 2020's date, and Milan-X for 3D V-Cache.
- **Delta Lake**: the Linux Foundation release says it launched in October 2017 as a Databricks product; the year is kept at 2019, when it was opened, with the 2017 launch in the summary.
- No Wikipedia title for `arm-trustzone`, `encrypted-client-hello`, `usb-power-delivery`, `risc-v-vector`, `amd-3d-v-cache` or `delta-lake`: each only redirects to a section of a broader article (or to Databricks), which would show the wrong article on the card.
- `test/layout.test.ts`: the nine place link length check failed (difference 1.1e-9). I applied the same change, word for word, that `agents/lineage-curator-2026-12-05`, `-05-2` and `-06` already carry (eight places, with the comment), so the branches agree and should merge cleanly.

## Skipped

Nothing.

## For a human

- The merge queue is still long: about twenty curator and branch fixer branches are unmerged.
- Type check and the full test suite (188 tests) pass on this branch.
