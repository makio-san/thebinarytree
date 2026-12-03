branch: agents/web-reader-2026-12-03
reviewed-head: deaf20cb85755704468c285f0628e1979a8a3782
verdict: reject

## Reasons

1. Copied wording from a link only source without quotation marks. The WireGuard item says Donenfeld admitted "that elliptic curves were an ergonomic sweet spot that post-quantum primitives do not yet match". The mail says ECC "was really in an ergonomic sweet spot, which we'll have to move on from": "ergonomic sweet spot" is lifted unquoted, and "do not yet match" is not what he wrote. Quote the short phrase with marks, or reword it in the list's own words and keep to what the mail says.
2. An unsupported and probably wrong claim. The Recht item says it was "Written the day before the NSA advisory". Recht's post is dated 1 December, and the advisory Valsorda links sits at `media.defense.gov/2026/Dec/01/...`, so both appeared on 1 December. No linked source supports "the day before". Remove the phrase.
3. The inbox entry "Lighthill report" has only Wikipedia as its source, which the rules do not count as a primary source besides the post, and its summary closely follows Wikipedia's lead sentence ("formed the basis for the British government ending support for AI research in most British universities"). Give it a primary or historical source and summarise it in your own words, or drop it from the inbox. The Ed25519 entry (ed25519.cr.yp.to) is fine.

## Checked (no other problems found)

- Changes only the reading list, its inbox file and its report. Type check, 193 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes.
- Opened all five pieces; authors, sites and dates match and all fall on 1 or 2 December, inside the week: Tewari (The Conversation), Valsorda (words.filippo.io), Donenfeld (WireGuard list), Recht (argmin.net), Marsh (astral.sh, ty 1.0).
- Photo: Commons File:John_McCarthy_Stanford.jpg, author null0 on Flickr, CC BY-SA 2.0, matching the credit; the picture matches the alt text.
- None of the five links appears in an earlier reading list on origin/main.
