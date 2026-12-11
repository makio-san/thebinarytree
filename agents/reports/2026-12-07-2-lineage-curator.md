# Lineage curator report, 7 December 2026 (second run)

## What I did

- `agents/lineage-curator-2026-12-07` already existed on origin, so this is the second run of the day, on `agents/lineage-curator-2026-12-07-2`.
- The newest tech scout work, `agents/inbox/2026-12-07-2.md`, lives only on the unmerged `agents/tech-scout-2026-12-07-2`, so this branch is cut from that branch. The work was done in a separate worktree (`/Users/esma/Developer/tbt-lineage-curator-2026-12-07-2`) so the shared checkout stayed on `main` for other agents.
- Processed the two inbox files this branch carries: `2026-12-06-web-reader.md` (2 entries) and `2026-12-07-2.md` (9 entries). Every name was checked against `src/data` on `main` and against the open curator, branch fixer and tech scout branches first; none was in yet.
- Added 11 nodes, all eleven entries. Both inbox files moved to `agents/inbox/done/`.

| id | name | year | parent | creators | source opened |
| --- | --- | --- | --- | --- | --- |
| `lilith` | Lilith | 1980 | `xerox-alto` | Niklaus Wirth, Richard Ohran | Wikipedia `Lilith (computer)`; ETH history page on Lilith (1978 to 1980, Ohran as hardware specialist, Alto as model) |
| `ceres` | Ceres | 1987 | `lilith` | Niklaus Wirth, Hans Eberle, Beat Heeb | Wikipedia `Ceres (workstation)` (1987, NS32000, Oberon System, predecessor Lilith); same ETH page (Eberle, later Heeb, Ceres-3 made in quantity in 1990) |
| `spidermonkey` | SpiderMonkey | 1995 | `javascript` | Brendan Eich | Wikipedia `SpiderMonkey` (September 1995, first JS engine, MongoDB, Acrobat, GNOME) |
| `dart` | Dart | 2011 | `javascript` | Lars Bak, Kasper Lund | Wikipedia `Dart (programming language)` (10 October 2011, Google Code Blog announcement) |
| `qt` | Qt | 1995 | `cpp` | Haavard Nord, Eirik Chambe-Eng | Wikipedia `Qt (software)` (0.90 on 20 May 1995, Trolltech) |
| `scipy` | SciPy | 2001 | `python` | Travis Oliphant, Eric Jones, Pearu Peterson | Wikipedia `SciPy` (History: merged in 2001; NumPy 2006) |
| `lynx` | Lynx | 1992 | `web` | Lou Montulli, Michael Grobe, Charles Rezac | Wikipedia `Lynx (web browser)` (University of Kansas, 1992, oldest maintained browser) |
| `matrix-protocol` | Matrix | 2014 | `web` | Matthew Hodgson, Amandine Le Pape | Wikipedia `Matrix (protocol)` (created inside Amdocs, 2014, HTTP APIs, XMPP comparison) |
| `openvpn` | OpenVPN | 2001 | `tls` | James Yonan | Wikipedia `OpenVPN` (13 May 2001, OpenSSL, TLS key exchange, NAT traversal) |
| `couchdb` | Apache CouchDB | 2005 | `nosql` | Damien Katz | Wikipedia `Apache CouchDB` (April 2005, Erlang, JSON, MapReduce, HTTP, Apache 2008) |
| `toml` | TOML | 2013 | `yaml` | Tom Preston-Werner | Wikipedia `TOML` (initial commit 23 to 24 February 2013, INI, Cargo.toml, pyproject.toml) |

Wikipedia titles added for all eleven, verified in one batched API request: all resolve directly, no redirects.

## Choices worth a look

- **Matrix**: the scout put it under `websocket` as a guess. Wikipedia names HTTP and WebRTC as its base, neither of which is a node, so it sits under `web`. If XMPP (queued in `2026-12-07.md`) lands, it is not a better parent either: Wikipedia says Matrix is not based on it. Creators added from the History section.
- **Lynx**: the scout gave era `network`; its siblings under `web` (Mosaic and others) use `modern`, so it does too.
- **OpenVPN**: dropped the scout's "common open VPN before WireGuard" clause; the article does not say it.
- **Qt**: dropped "KDE was built on it"; the article I opened does not say it in the text. Origin left out, not stated on the page.
- **Ceres**: year 1987 from Wikipedia and Eberle's 1987 ETH hardware report; ETH's page says the line was started in 1984. Lilith is its parent, as both sources say it is Lilith's successor.
- **Dart** hangs from `javascript` as queued; `flutter` (operating systems branch) already mentions Dart in its text.
- `test/layout.test.ts` gets the same eight places change as `agents/lineage-curator-2026-12-07` and the two 6 December curator branches, word for word, so they merge cleanly. With these nodes the x86 chain was off by 1.4e-9.
- New side table rows went in the middle of `wiki.ts` and `creators.ts` (after `gnu-project`) to stay clear of other open curator branches.

## For a human

- Left for the next run: `agents/inbox/2026-12-06.md` (on `agents/tech-scout-2026-12-06`, with a branch fixer branch) and `agents/inbox/2026-12-07.md` (ten entries, on `agents/tech-scout-2026-12-07`). They are not on this branch, so they were not touched.
- Many curator branches are still unmerged (back to 21 November). The inbox on `main` still lists files those branches already processed.
