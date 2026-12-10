# Web reader inbox, 2026-12-10

Two candidates named in the essay by Christopher Soghoian read this morning that the tree lacks. Both names were searched in `src/data`, in the inboxes (open and done) and on the open agent branches first, and the facts below come from the sources listed, not from the post that led to them. The other technologies these pieces name are already in the tree or queued: ML-KEM, SLH-DSA, ECC, RSA and the Atari 2600 are nodes, and ML-DSA is queued in `agents/inbox/2026-12-01-2.md`.

## FrodoKEM
- year: 2017
- kind: concept
- era: modern
- parent: post-quantum (sibling of ml-kem)
- creators: Joppe W. Bos, Léo Ducas, Patrick Longa, Michael Naehrig, Chris Peikert, Douglas Stebila, with the rest of the FrodoKEM team
- wikipedia: none (no English article yet)
- summary: A post-quantum key encapsulation mechanism built on the plain learning with errors problem over unstructured lattices, chosen to be conservative rather than compact. It grew from the Frodo key exchange presented at ACM CCS 2016, was submitted to NIST on 30 November 2017 and became a round 3 alternate there without being selected, and is now standardized by ISO in ISO/IEC 18033-2:2006/Amd 2:2026. Germany's BSI recommends it for long-term confidentiality.
- sources: https://frodokem.org/, https://en.wikipedia.org/wiki/Learning_with_errors
- confidence: high
- found via: https://soghoian.net/blog/internet-needs-new-locks/
- note: the year is the FrodoKEM submission (30 November 2017, per frodokem.org); the earlier Frodo key exchange paper is from CCS 2016. frodokem.org lists the full team, which is longer than the creators line above.

## Dual_EC_DRBG
- year: 2006
- kind: concept
- era: modern
- parent: ecc
- creators: National Security Agency
- wikipedia: Dual_EC_DRBG
- summary: A pseudorandom number generator built on elliptic curves that the NSA brought to the ANSI X9.82 work in the early 2000s and NIST standardized in SP 800-90A around June 2006. Its design allowed a backdoor that only the holder of a secret value could use; leaked NSA memos reported in 2013 indicated the agency had engineered it, and NIST withdrew it in 2014.
- sources: https://en.wikipedia.org/wiki/Dual_EC_DRBG
- confidence: medium
- found via: https://soghoian.net/blog/internet-needs-new-locks/
- note: the year is the NIST standard. The curator should open NIST SP 800-90A and its 2014 withdrawal notice as a second source before adding it; the node could also sit under a random number generation or security standards node if the tree has one.
