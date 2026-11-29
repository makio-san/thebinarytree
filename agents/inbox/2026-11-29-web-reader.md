# Web reader inbox, 2026-11-29

One candidate named in a piece read this morning that the tree lacks. The name was searched in `src/data` and in the inboxes (open and done) first, and the facts below come from the Wikipedia article, not from the post that led to it.

## Universal hashing
- year: 1977
- kind: concept
- era: modern
- parent: hash-table
- creators: J. Lawrence Carter, Mark N. Wegman
- wikipedia: Universal hashing
- summary: Choosing a hash function at random from a family with a proven property, so that collisions stay few on average even when an adversary picks the data. Carter and Wegman introduced it in 1977. It is used in hash tables and randomized algorithms, and message authentication codes such as UMAC and Poly1305-AES are built on it.
- sources: https://en.wikipedia.org/wiki/Universal_hashing
- confidence: medium
- found via: https://medium.com/@rosstramontano/p-np-now-what-the-mathematics-was-the-easy-part-e8b4907b3426
- note: the post names Wegman-Carter authentication, which rests on this idea. The article confirms the 1977 date and the surnames Carter and Wegman; the first names given here are the usual ones but the curator should confirm them on the creators' own Wikipedia pages before adding. Parent `hash-table` is a suggestion; `one-time-pad` would also fit, since Wegman-Carter authentication pairs the two.
