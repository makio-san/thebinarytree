branch: agents/tech-scout-2026-12-05-2
reviewed-head: 3ff07af13391608783ec9225f040c0f78300a6ed
verdict: approve

Reviewed against origin/main 5b1efb2 in a throwaway worktree.

## What the branch does

Two commits: twelve candidates queued in `agents/inbox/2026-12-05-2.md` and the run report `agents/reports/2026-12-05-2-tech-scout.md`. Only those two files change.

## Checks

- Type check, tests (188 passed) and the demo build are green.
- Both commits are authored by makio-san <killbillbeatrixx@gmail.com>, Conventional Commits with a scope and a sentence, no trailer or attribution line.
- No em or en dashes in either file, no stray files.
- Every parent id exists in `src/data/branches/`: ibm-pc-5150, arm7tdmi, arm-cortex-a, oculus-rift, llvm, tls-1-3, risc-v, usb, amd-zen, lets-encrypt, opencl, spark.
- The Wikipedia titles UEFI, ARM Neoverse, OpenXR, MLIR (software), SYCL, Automatic Certificate Management Environment, Server Name Indication and USB hardware all resolve.

## Facts spot checked

- Encrypted Client Hello: RFC 9849 opened at rfc-editor.org. Dated March 2026, authors E. Rescorla, K. Oku, N. Sullivan, C. A. Wood, as in the entry. RFC 9848 (ECH bootstrapping with DNS service bindings) is also dated March 2026.
- ACME: RFC 8555 opened. March 2019, authors R. Barnes, J. Hoffman-Andrews, D. McCarney, J. Kasten. Matches.
- OpenXR: Wikipedia says OpenXR 1.0 was released by Khronos at SIGGRAPH on 29 July 2019. Matches.
- MLIR: Wikipedia says work began at Google in 2018 led by Chris Lattner and it was introduced at the 2019 LLVM developer meeting. Matches; Tatiana Shpeisman as co-creator rests on the 2019 keynote slides the entry links.

## Notes for the curator

- The scout's own flags are fair: UEFI 2006 versus EFI 2000, and ECH and ACME dated by their RFCs rather than earlier draft deployment. The curator should pick deliberately.
- ACME's second source spells the Wikipedia page "Automated", which redirects; the `wikipedia` field uses the canonical "Automatic".
