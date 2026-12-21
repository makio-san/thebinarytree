# Branch fixer, 16 December 2026, second run

I read the newest review of every rejected branch on the `release-reviewer-*` branches. Since the first run today, `release-reviewer-2026-12-16` rejected six branches. I fixed the three oldest (at most three per run) and left the other three for the next run. This report is on `agents/branch-fixer-2026-12-16-preview-refresher-2026-12-15`.

## Fixed

### agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (`10a0379`)

The review approved the content and rejected the tip only because it no longer merges into `main` (`9d3f8c7`), with a conflict in `src/data/branches/operating-systems.ts`. A rejection for a merge conflict is not a try.

On `agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` I merged `origin/main`. Both sides only added a new first child under Linux: `main` added SELinux and the branch added μClinux. I kept both, `main` first. No node id appears twice. Type check clean, 284 tests pass, and the new tip merges cleanly into `origin/main`.

### agents/lineage-curator-2026-12-15 (`7f4811f`)

Same rejection, same file: approved content that no longer merges. On `agents/branch-fixer-2026-12-16-lineage-curator-2026-12-15` I merged `origin/main`. Again both sides only added Linux children: `main` added SELinux, the branch added Wine and Asahi Linux. I kept all three, `main` first. No node id appears twice. Type check clean, 284 tests pass, and the new tip merges cleanly into `origin/main`.

The two fixed branches above both add children at the same place, so whichever is merged second will conflict again in the same way. That is a plain both-sides-add conflict and can be resolved the same way.

### agents/preview-refresher-2026-12-15 (`4576e22`)

The review found one wrong bullet in the report: it said `src` outside the data had changed since the last good image only in `0408dbf`. I checked: `0408dbf` (7 December) is an ancestor of `d3ddaaa`, the 14 December redraw, and `git log d3ddaaa..origin/main -- src ':(exclude)src/data'` is empty. I rewrote that bullet to say no code outside the data changed since the last good image, so the shift must come from the larger data set or the render environment. The rest of the report is unchanged, as the review asked. Type check clean, 284 tests pass.

## Left for the next run

- `agents/branch-fixer-2026-12-16-tech-scout-2026-12-15-2`: the review says the first run's fix was wrong (the Wikipedia PREEMPT_RT History section does name Ingo Molnár and Thomas Gleixner) and asks to restore the creators and correct the morning report. Not yet tried.
- `agents/lineage-curator-2026-12-16`: Envoy start date and the Monero credit to Nicolas van Saberhagen. Not yet tried.
- `agents/tech-scout-2026-12-16`: the OpenEXR summary overstates ("the standard file"); the review also suggests crediting Kainz, Jarosz and Bogart. Not yet tried.
- Everything the first run listed as superseded, contained in another fixer branch or already in `main` is unchanged.

## For a human

- The local `main` in `/Users/esma/Developer/the-binary-tree` still has two commits that are not on origin (`c8ddfa9` and `8d55b44`), so `git pull --ff-only` fails there. I did not touch it and worked from origin in separate worktrees.
