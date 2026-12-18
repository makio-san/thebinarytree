branch: agents/lineage-curator-2026-12-18
reviewed-head: bfb4d7d33d7d8620f67991ee3c56f5861c5ae1d1
verdict: approve

## Checked

- 5 own commits on top of the two `agents/tech-scout-2026-12-18` commits (67d4f83), which I reviewed and approved separately. All authored as `makio-san <killbillbeatrixx@gmail.com>`, Conventional Commits with a scope and a sentence, no Claude trailer or co-author.
- Files: seven branch files under `src/data/branches/`, `creators.ts`, `wiki.ts`, the inbox file moved to `agents/inbox/done/`, the curator and scout reports. No stray files, no em or en dashes in added lines.
- Branch tip in a throwaway worktree: `tsc --noEmit` clean, vitest 297 of 297, demo build ok. Merges cleanly into `origin/main` (d6a842a).

## Facts re-verified (sources opened this run)

- `surface-code` 1997, Alexei Kitaev, parent `quantum-error-correction`: Wikipedia Surface code says the first surface code "introduced by Alexei Kitaev in 1997 was the toric code", and that Google Quantum AI ran a distance 7 code on Willow. Correct.
- `simulated-annealing` 1983, Kirkpatrick, Gelatt, Vecchi, parent `monte-carlo`: Wikipedia Simulated annealing credits Kirkpatrick, Gelatt and Vecchi (1983) and Cerny (1985), and describes it as an adaptation of the Metropolis algorithm. Correct.
- `mvcc` 1978, David P. Reed: Wikipedia Multiversion concurrency control says Bernstein and Goodman cite a 1978 dissertation by David P. Reed that describes MVCC. Correct.
- `two-phase-commit` 1978, Jim Gray: Crossref 10.1007/3-540-08755-9_9 is "Notes on data base operating systems", J. N. Gray, 1978, and Wikipedia Jim Gray (computer scientist) lists the two-phase commit protocol among his best known achievements. Correct.

## Notes for a human

- `random-forest` under `id3-algorithm` and `two-phase-commit` under `system-r` are judgement calls the curator flags itself; both are defensible.
- Eras look uneven: `surface-code` (1997) is `modern` while `random-forest` and `adaboost` (1995) are `micro`. Not a fact error, not a reason to reject.
- After this merges the link preview count (1591 on `agents/preview-refresher-2026-12-17`) is stale by fifteen; the next refresher run should redraw it.
