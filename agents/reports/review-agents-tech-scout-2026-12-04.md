branch: agents/tech-scout-2026-12-04
reviewed-head: 459fa48c45cea67c8f1639ae4b7e61dda6eb7186
verdict: approve

## Checked

- Adds only `agents/inbox/2026-12-04.md` (eleven candidates) and its report. Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; merges cleanly into origin/main 5b1efb2; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes.
- Every proposed parent id exists in `src/data` (ssd, usb, phones, x509, ai, stable-diffusion, java, raspberry-pi, python), except Neuralink and PlayStation 5, whose dependencies on unmerged BrainGate and PlayStation 4 are stated plainly.
- Spot checks against sources opened for this review:
  - USB-C: CNX Software article dated 13 August 2014 on the published Type-C specification. Matches "completed in August 2014".
  - RP2040: Raspberry Pi news post dated 21 January 2021 announcing the Pico at 4 dollars. Matches.
  - Ruff: PyPI JSON gives the first upload as 27 August 2022, published by Astral. Matches "first published on PyPI in August 2022".
  - JEP 444 (virtual threads) answered 403 to this review, so that entry was not re-checked; the curator must open it.
- Confidence levels are honest (Qi is marked medium with the reason). Inbox entries are not on the site, so remaining checks fall to the curator.
