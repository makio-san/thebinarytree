# Web reader inbox, 2026-11-30

Two candidates named in pieces read this morning that the tree lacks. Each name was searched in `src/data` and in the inboxes (open and done) first, and the facts below come from the standards documents and Wikipedia, not from the posts that led to them.

## Time-based One-Time Password (TOTP)
- year: 2011
- kind: concept
- era: modern
- parent: two-factor
- creators: David M'Raihi, Salah Machani, Mingliang Pei, Johan Rydell
- wikipedia: Time-based one-time password
- summary: A code that changes every 30 seconds, computed from a shared secret and the current time. It extends the counter based HOTP algorithm of RFC 4226 and was published by the IETF as RFC 6238 in May 2011. It is what most authenticator apps show.
- sources: https://www.rfc-editor.org/rfc/rfc6238.txt, https://en.wikipedia.org/wiki/Time-based_one-time_password
- confidence: high
- found via: https://shkspr.mobi/blog/2026/11/your-family-should-have-a-shared-two-factor-authentication-code/
- note: the RFC header gives the authors as D. M'Raihi, S. Machani, M. Pei and J. Rydell; the first names here are the usual ones and should be confirmed before they go into creators.

## Argon2
- year: 2015
- kind: concept
- era: modern
- parent: password-hashing
- creators: Alex Biryukov, Daniel Dinu, Dmitry Khovratovich
- wikipedia: Argon2
- summary: A memory hard password hashing function from the University of Luxembourg that won the Password Hashing Competition in 2015. It fills a large block of memory so that guessing passwords on GPUs costs more. It was written up as RFC 9106 in September 2021, which recommends the Argon2id variant.
- sources: https://en.wikipedia.org/wiki/Argon2, https://www.rfc-editor.org/rfc/rfc9106.txt
- confidence: high
- found via: https://medium.com/@rosstramontano/when-cryptography-becomes-economic-warfare-pnp-and-the-world-between-p-np-and-p-np-21469507c4d5
