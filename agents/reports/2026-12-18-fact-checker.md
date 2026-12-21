# Fact-checker, 2026-12-18

Slice: the whole `blockchain` branch (Blockchain and Digital Money, `src/data/branches/blockchain.ts`, 46 nodes including 5 groups), with its entries in `creators.ts` and `wiki.ts`. Not in the audit log before.

## Method

- Wikipedia titles: the 40 titles the branch uses, in one batched `action=query` request (`redirects=1`, disambiguation page prop). Two were wrong (see Fixed). The rest resolve and none is a disambiguation page.
- Facts: the plain text of 41 articles (one request every 5 seconds; three HTTP 429 answers, retried after Retry-After), including context articles Blockchain, History of bitcoin, Wei Dai, Nick Szabo, Peercoin, Bitcoin network, Ethereum Classic, Schnorr signature and List of bitcoin forks.
- Tone: no em or en dashes, no marketing words found; every leaf has a summary.
- `tsc --noEmit` passes and `vitest run` passes (297 tests) before each commit.
- Worked in its own worktree, `/Users/esma/Developer/tbt-fact-checker-2026-12-18`, branched from `origin/main` (d6a842a). The shared checkout's local `main` still has two commits that are not on `origin/main` (8d55b44, c8ddfa9), so `git pull --ff-only` failed there; it was left untouched.

## Fixed

| Node | Was | Now | Source |
| --- | --- | --- | --- |
| `taproot` (title) | `Taproot`, the article about plant roots | `List of bitcoin forks`, which has the Taproot section the disambiguation page points to (no standalone article exists) | https://en.wikipedia.org/wiki/Taproot_(disambiguation) |
| `chainlink` (title) | `Chainlink`, which redirects to `Chain-link fencing` | `Chainlink (blockchain oracle)` | https://en.wikipedia.org/wiki/Chainlink_(blockchain_oracle) |
| `chainlink` | creators Sergey Nazarov; no launch year | Sergey Nazarov, Steve Ellis; 2017 white paper, network launched 2019 | same |
| `solana` | creators Anatoly Yakovenko | adds Raj Gokal; founded 2018, launched March 2020 | https://en.wikipedia.org/wiki/Solana_(blockchain_platform) |
| `polkadot` | "Gavin Wood’s network"; creators Gavin Wood | created by Gavin Wood, Robert Habermeier and Peter Czaban; white paper 2016, launched 2020 | https://en.wikipedia.org/wiki/Polkadot_(blockchain_platform) |
| `bit-gold` | "Described before it was implemented." | "It was never implemented." | https://en.wikipedia.org/wiki/Nick_Szabo |
| `timestamping` | "The first blockchain idea." | "Bitcoin’s blockchain was later built on their work." The Blockchain article credits Chaum’s 1982 dissertation with the first blockchain-like protocol. | https://en.wikipedia.org/wiki/Blockchain |
| `paypal` | year 1998 with no launch year | company started 1998 by Levchin, Thiel and Nosek; payment system launched 1999 | https://en.wikipedia.org/wiki/PayPal |
| `monero` | "hides senders and amounts using ring signatures" | senders by ring signatures, receivers by stealth addresses, amounts by confidential transactions since 2017 | https://en.wikipedia.org/wiki/Monero |
| `lightning-network` | proposed 2015 only | adds the 2018 launch by Lightning Labs | https://en.wikipedia.org/wiki/Lightning_Network |
| `hyperledger` | year 2016; "Fabric contributed by IBM" | year 2015 (Linux Foundation announced it in December 2015); Fabric grew from code by IBM, Digital Asset and Blockstream | https://en.wikipedia.org/wiki/Hyperledger |

## Doubts, not changed

- `ecash` year 1983: the Ecash article says Chaum conceived it in 1982 and published the idea in a 1983 paper. 1983 matches the paper; the node could say so. https://en.wikipedia.org/wiki/Ecash
- `dogecoin` origin USA: Markus was in Portland, Oregon, but Palmer, credited with making the idea a reality, was in Sydney, Australia. https://en.wikipedia.org/wiki/Dogecoin
- `cardano`: the article names Charles Hoskinson and Jeremy Wood as founders of IOHK and of Cardano; "its node written in Haskell" is not in it (only Plutus is said to be written in Haskell); origin USA while the Cardano Foundation is in Zug, Switzerland. https://en.wikipedia.org/wiki/Cardano_(blockchain_platform)
- `solana` "built a clock into the protocol": not in the article read (proof of history is not mentioned). https://en.wikipedia.org/wiki/Solana_(blockchain_platform)
- `zookeeper` "Yahoo granted the code to Apache in 2008": the article confirms Yahoo origin and the Hadoop sub-project, but gives no year. https://en.wikipedia.org/wiki/Apache_ZooKeeper
- `raft` 2014 and `etcd` 2013 as its child: the Raft article gives no year (the USENIX paper is 2014); etcd was announced in June 2013, so the child predates its parent. Probably fine (etcd used the Raft draft) but worth a source. https://en.wikipedia.org/wiki/Raft_(algorithm), https://en.wikipedia.org/wiki/Etcd
- `bitcoin-whitepaper` "a nine page paper": not checked; fetching https://bitcoin.org/bitcoin.pdf failed with a TLS error.
- `erc-20` creators Fabian Vogelsteller, Vitalik Buterin: the Ethereum article names only Vogelsteller (November 2015). Buterin may come from EIP-20, not opened.
- `segwit` and `taproot` creators Pieter Wuille: not named in the SegWit, Bitcoin or List of bitcoin forks articles read.
- `bitcoin-etf` (January 2024): no source opened this run and no Wikipedia title.

## Confirmed

DigiCash (1989, bankrupt 1998), cypherpunks (late 1992, Hughes, May, Gilmore), b-money (1998), Hashcash (March 1997, Adam Back), Bitcoin (white paper 31 October 2008, genesis block 3 January 2009 with The Times headline), Bitcoin Pizza (22 May 2010, 10,000 BTC, two pizzas), Litecoin (Charlie Lee, October 2011, 2.5 minute blocks), Dogecoin (December 2013, joke), Monero (2014), Zcash (October 2016, zero knowledge proofs), SegWit (activated August 2017, malleability, block size), Taproot (November 2021, Schnorr), smart contracts (Szabo 1994), Ethereum (conceived 2013, live July 2015), Solidity (proposed by Gavin Wood, August 2014), ERC-20 (November 2015), The DAO (2016, one third drained, chain split), CryptoKitties (2017, Canadian, congested Ethereum), Uniswap (November 2018, Hayden Adams, automated market maker), The Merge (15 September 2022, over 99 percent energy cut), Cardano (launched 2017), Tether (2014, largest stablecoin), Byzantine Generals (1982, Lamport, Shostak, Pease), PBFT (1999, Castro, Liskov), Paxos (submitted 1989, published 1998), etcd (CoreOS, June 2013, Raft, Chubby, ZooKeeper, Kubernetes), zero knowledge proofs (1985, Goldwasser, Micali, Rackoff), proof of stake (Peercoin, August 2012 paper by Sunny King and Scott Nadal).

## Wikipedia titles worth a look

- Several titles are redirects to a section of a broader article, which works but shows that article’s summary and image: `bit-gold` (Nick Szabo), `b-money` (Wei Dai), `pbft` (Byzantine fault), `bitcoin-pizza` (History of bitcoin), `ethereum-merge` (Ethereum). `bitcoin-whitepaper` uses `Satoshi Nakamoto`. `taproot` now uses `List of bitcoin forks` for the same reason.
- `erc-20` and `bitcoin-etf` have no entry in `WIKI_TITLES`; `ERC-20` redirects to the ERC20 section of `Ethereum`.
