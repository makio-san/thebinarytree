branch: agents/lineage-curator-2026-12-06-2
reviewed-head: f510e91051ada7c2330762da16ac43a959f93319
verdict: approve

## Checked

- Five commits by makio-san (two of them are the approved `agents/tech-scout-2026-12-05-2`, which this branch is cut from), scoped Conventional Commit messages, no trailer or attribution.
- Paths: `src/data/**`, `test/layout.test.ts`, `agents/inbox/done/2026-12-05-2.md`, two reports. No em or en dashes in added lines, no stray files.
- Type check clean, 188 of 188 tests and the demo build pass on the tip. Merges cleanly into origin/main 7e5a31b. The `test/layout.test.ts` change is the same eight place tolerance other open curator branches carry.
- Parents walked in the built tree: uefi under ibm-pc-5150, arm-trustzone under arm7tdmi, arm-neoverse under arm-cortex-a, openxr under oculus-rift, mlir under llvm, encrypted-client-hello under tls-1-3, risc-v-vector under risc-v, usb-power-delivery under usb, amd-3d-v-cache under amd-zen, acme under lets-encrypt, sycl under opencl, delta-lake under spark. All parents are older than their children.

## Spot checks, sources opened for this review

- Encrypted Client Hello: RFC 9849 on rfc-editor.org. March 2026, authors Rescorla, Oku, Sullivan and Wood, refers to RFC 9848 for DNS. Matches.
- ACME: RFC 8555. March 2019, authors Barnes, Hoffman-Andrews, McCarney and Kasten. Wikipedia: designed by ISRG for Let's Encrypt. Matches.
- UEFI: Wikipedia. EFI 1.02 on Intel's first Itanium machines of 2000, handed to the Unified EFI Forum in July 2005. Matches.
- Arm Neoverse: Wikipedia. N1 announced 20 February 2019, from the Cortex-A76; Graviton2 (64 core) and Ampere Altra use it. Matches.
- OpenXR: Wikipedia. Announced February 2017, 1.0 at SIGGRAPH on 29 July 2019. Matches.
- SYCL: Wikipedia. Provisional 1.2 in March 2014, final in May 2015. Matches.
- MLIR: Wikipedia. Begun at Google in 2018 by Chris Lattner, released in LLVM in 2019. Matches.
- AMD 3D V-Cache: Wikipedia Zen 3. Ryzen 7 5800X3D on 20 April 2022, first PC product with stacked L3, 64 MB, copper to copper hybrid bond. Matches.
