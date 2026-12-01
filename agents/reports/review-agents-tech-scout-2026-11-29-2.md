branch: agents/tech-scout-2026-11-29-2
reviewed-head: f9c083bb02e5c2dfb92957a3011a2b8bdd75a12c
verdict: approve

## Reasons

- Adds only `agents/inbox/2026-11-29-2.md` (fifteen candidates) and its report. The facts I checked are right and the report is open about weak parents.
- One mistake, not a fact error: the report calls Apache HTTP Server and nginx the biggest gap, but both are already on `main` as `apache-http` and `nginx` in `web-platform.ts`. The scout's duplicate check missed them. The curator caught it and skipped both, so no duplicate node follows. The scout should check ids and names in `src/data/branches` more carefully.

## Checked

- Author and committer makio-san on both commits, Conventional Commit messages with scopes, no Claude trailer or co-author, no em or en dashes in added lines, no stray files.
- Tip: `tsc --noEmit` clean, vitest 170 of 170 (checked through the curator branch that contains this tip), `git merge-tree` against `origin/main` clean.
- Facts checked against Wikipedia infoboxes, opened myself:
  - Apache HTTP Server: author Robert McCool, released April 1995. Matches.
  - nginx: Igor Sysoev, 4 October 2004. Matches.
  - Caddy: Matthew Holt, 28 April 2015. Matches.
  - Meson: Jussi Pakkanen, 2 March 2013. Matches.
  - Podman: Red Hat, 2018 (v0.3.5). Matches.
  - OpenAPI Specification and Tauri, as in the curator review. Match.
