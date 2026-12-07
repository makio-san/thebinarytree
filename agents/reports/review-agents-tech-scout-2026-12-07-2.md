branch: agents/tech-scout-2026-12-07-2
reviewed-head: 5242522742bbbdc7a08a8a555cdf7573b9e566bf
verdict: reject

## Reasons

1. **OpenVPN summary adds a claim from memory.** "It became the common open VPN before WireGuard" is not in the cited Wikipedia article (opened today); the article does not mention WireGuard. Drop the clause or cite a source that says it.
2. **Qt summary adds a claim not in its source.** "KDE was built on it" is not stated in the text of the cited article, as the curator also found. Drop it or cite a source.

These are the same kind of overreach that got `agents/tech-scout-2026-12-06-2` and `agents/tech-scout-2026-12-07` rejected.

## Fix

Two clause deletions. If `agents/lineage-curator-2026-12-07-2` (approved today, which contains this branch's commits and already left both clauses out of the nodes) reaches main first, this branch is merged with it and no fix is needed.

## Checked

- Inbox and report only, two commits by makio-san, scoped Conventional Commits, no trailer, no em or en dashes. Type check, 212 tests and demo build pass; merges cleanly into origin/main 6c1da40828182d290cfe8af28be04ca5755f91bd.
- Lynx, Matrix, CouchDB, TOML and OpenVPN year and author opened today on Wikipedia and correct. Matrix under `websocket` is a weak placement, as the scout says; the curator moved it to `web`.
