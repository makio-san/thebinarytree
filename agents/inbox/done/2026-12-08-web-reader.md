# Web reader inbox, 2026-12-08

Two candidates named in the int08h piece on P-256 read this morning that the tree lacks. Both names were searched in `src/data`, in the inboxes (open and done) and on the open agent branches first, and the facts below come from the sources listed, not from the post that led to them. The other technologies the piece names are already in the tree or queued: elliptic curve cryptography is `ecc`, certificate transparency and passkeys are in the tree, and Ed25519 is in `agents/inbox/2026-12-03-web-reader.md`.

## ECDSA
- year: 1992
- kind: concept
- era: micro
- parent: ecc
- creators: Scott Vanstone
- wikipedia: Elliptic Curve Digital Signature Algorithm
- summary: The Digital Signature Algorithm rebuilt on elliptic curves, so a signature needs a much smaller key. Scott Vanstone proposed it in 1992 in answer to NIST's call for comments on the first Digital Signature Standard, and it became ANSI X9.62 in 1999 and FIPS 186-2 in 2000.
- sources: https://www.cs.miami.edu/home/burt/learning/Csc609.142/ecdsa-cert.pdf, https://en.wikipedia.org/wiki/Elliptic_Curve_Digital_Signature_Algorithm
- confidence: high
- found via: https://www.int08h.com/post/p-256-obituary/
- note: the source paper is Johnson, Menezes and Vanstone, "The Elliptic Curve Digital Signature Algorithm (ECDSA)", Certicom; it gives the 1992 proposal and the ISO 1998, ANSI 1999, IEEE and FIPS 2000 dates. The tree has no `dsa` node yet, so `ecc` is the parent.

## DNSSEC
- year: 1997
- kind: network
- era: network
- parent: dns
- creators: D. Eastlake 3rd, C. Kaufman (as RFC 2065 names them)
- wikipedia: Domain Name System Security Extensions
- summary: Extensions that let a resolver check that DNS answers are signed by the owner of the zone, added because the original DNS had no security. The first specification, RFC 2065, came out in January 1997, a reworked one followed in 2005, and the root zone was signed on 15 July 2010.
- sources: https://www.rfc-editor.org/rfc/rfc2065.txt, https://en.wikipedia.org/wiki/Domain_Name_System_Security_Extensions
- confidence: high
- found via: https://www.int08h.com/post/p-256-obituary/
- note: Eastlake and Kaufman are the authors of RFC 2065, not the sole designers of DNSSEC as deployed; the 2005 RFCs 4033 to 4035 replaced RFC 2535. Wikipedia credits Steve Bellovin's 1990 discovery of DNS flaws as the start of the work.
