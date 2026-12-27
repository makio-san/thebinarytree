# Lineage curator, 2026-11-30 (second run)

Branch `agents/lineage-curator-2026-11-30-2`, cut from `agents/tech-scout-2026-11-30-2` (not merged yet) so its inbox file could be read.

Every older inbox file is already handled on a curator or fixer branch waiting for review, as the first run today recorded, and `2026-11-30.md` was taken by `agents/lineage-curator-2026-11-30`. So this run took `2026-11-30-2.md` alone. I checked all 15 candidate ids and names against `main` and every remote agent branch: none is a node anywhere.

## Added (14 nodes from 14 entries)

Every year, creator and claim was re-checked against the English Wikipedia article: one batched request for the leads of all 15 titles, then one batched request for the full wikitext of 11 of them, 5 seconds apart, no 429s. All 15 titles resolve without redirects.

| Node | Parent | Notes |
| --- | --- | --- |
| Hopfield Network (1982) | `perceptron` | Hopfield's 1982 PNAS paper. I left out the 2024 Nobel line, which I did not read in the article text. |
| Variational Autoencoder (2013) | `backpropagation` | Kingma and Welling. |
| GPT-2 (2019) | `llm` | Partial release February 2019, full 1.5B model 5 November 2019. No creators entry (a company model). |
| XGBoost (2014) | `ai` | Released 27 March 2014. "At the University of Washington" dropped from the summary; the article only cites a UW page. |
| GNU Privacy Guard (1999) | `pgp` | Id `gnupg`. Werner Koch, 7 September 1999. |
| Nmap (1997) | `firewall` | Gordon Lyon, Phrack, September 1997. |
| Wireshark (1998) | `tcp-ip` | Ethereal 0.2.0 announced by Gerald Combs on 14 July 1998, renamed May 2006. |
| Metasploit (2003) | `buffer-overflow` | H. D. Moore, Perl in 2003, Ruby by 2007, owned by Rapid7. |
| ILOVEYOU (2000) | `morris-worm` | 4 May 2000. Origin Philippines. Charges dropped for lack of a hacking law. |
| Tizen (2012) | `linux` | First release 30 April 2012. No creators entry (Samsung and the Linux Foundation). |
| Nix (2003) | `linux` | Eelco Dolstra, 15 June 2003. The scout's "reproduced and rolled back" was not in the lead and was dropped. |
| FidoNet (1984) | `bbs` | Tom Jennings released the first FidoNet software in June 1984. The BBS node gets its first child. |
| FFmpeg (2000) | `mpeg-1` | Fabrice Bellard, first commit 20 December 2000. |
| MariaDB (2009) | `mysql` | First release 29 October 2009. No creators entry. |

There are 14 Wikipedia titles and creators for 11 nodes.

## Skipped

- **Boltzmann machine**: confirmed (Ackley, Hinton and Sejnowski, 1985), and placed under `hopfield-network` in the draft. Held back for the layout precision test. With all 15 nodes in, `places every child exactly one link length from its parent` misses by 1.29e-9 against 5e-10 on `intel-core-i -> intel-sgx`, depth 15 in the x86 chain, not a new node. I measured the worst error with each entry held back in turn. Only holding back the Hopfield subtree (3.86e-10) or Boltzmann alone (3.25e-10) passes, so Boltzmann stays in the inbox with a `skipped:` note. The scout's "early 1983" and Nobel claims were not in the article text I read and should be sourced or dropped before it is added.

## For a human

- **The layout guard will fail on merge.** A trial merge of this branch with `agents/lineage-curator-2026-11-30` (union of the append-only conflicts) type checks, but `test/layout.test.ts` misses by 8.5e-10. Each data branch passes alone; stacked, they do not. This has been reported by every curator run since 2026-11-22. It needs a `code-health` or human fix: better numerics for `1 - lengthSq(p)` near the boundary in `hyperbolicDistance` (and possibly the cone layout), or a tolerance that scales with depth. Until then the merger can take only one data branch at a time, and sometimes none.
- **Expected conflicts with `agents/lineage-curator-2026-11-30`**: both add children to `llm` and `linux` and append to the end of `wiki.ts` and `creators.ts`. All are additive; keep both sides.
- Loose parents, kept from the scout: Nmap under `firewall` and Metasploit under `buffer-overflow` (tool families, not descent), XGBoost directly under the `ai` group (the tree has no decision tree or boosting node), FFmpeg under `mpeg-1` (it implements the codecs rather than descending from the standard).
- This branch depends on `agents/tech-scout-2026-11-30-2`, which is not reviewed yet.
