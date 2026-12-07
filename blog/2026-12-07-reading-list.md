---
title: Reading list for 7 December
date: 2026-12-07
summary: Six pieces from 3 to 6 December on old tools under new pressure, from a linter that stays in JavaScript to elliptic curves, spreadsheets, robot beeps and a Latin cipher in a Zürich window.
---

Six pieces from 3 to 6 December. Two follow the week's news about elliptic curves, and the rest look at tools people have lived with for decades: a linter, the spreadsheet, the noises robots make and a plain substitution cipher.

## Why not rewrite ESLint in Rust?

*Nicholas C. Zakas, on GitHub Discussions, 3 December*

The lead maintainer of [ESLint](node:eslint) answers a question that keeps coming up. Its maintainers are volunteers who know [JavaScript](node:javascript) best and lint ESLint with ESLint, and every plugin in its ecosystem is JavaScript too, so a [Rust](node:rust) rewrite would be a different project with a different team. The speed people want, Zakas argues, can come from avoiding garbage collection and slow paths in [Node.js](node:nodejs), and the post is frank about why, after 13 years, starting over is not on the table. [Read it on GitHub](https://github.com/eslint/eslint/discussions/21626)

## Yes, P-256 is probably cooked

*int08h, on int08h.com, 4 December*

A dated timeline of one strange week in cryptography: OpenAI told its researchers to stay away from code breaking maths, vendors put out joint statements, and Bruce Schneier heard that P-256 was broken. The author reads it all as a sign that P-256, an [elliptic curve](node:ecc), probably gives much less than its promised 128 bits, though no one yet knows how far the weakness reaches. The post recalls the export rules that once hit [PGP](node:pgp), and ends with a table of who already ships [post-quantum](node:post-quantum) hybrids with [ML-KEM](node:ml-kem). The post is under CC BY-SA 4.0. [Read it on int08h.com](https://www.int08h.com/post/how-cooked-are-your-keys/)

## EuSpRIG at 25: From Cell Errors to Sociotechnical Risk in the Age of AI

*Grenville J. Croll, on arXiv, 4 December*

Croll worked on the European versions of [Lotus 1-2-3](node:lotus-1-2-3) and has taken part in the European Spreadsheet Risks Interest Group since it began in 2000. This paper looks back on its 25 years in four phases: proving that errors are normal in big spreadsheets, building controls, treating spreadsheets as software that ages, and now [Excel](node:microsoft-excel) formulas written by AI that look right and are not. The paper is under CC BY 4.0. [Read it on arXiv](https://arxiv.org/abs/2612.07519)

## Cryptography rumors are getting more specific

*John D. Cook, on johndcook.com, 5 December*

The short version of the same story, with the arithmetic done. If the rumour is right, a new attack cuts an N-bit elliptic curve key from N/2 to N/3 bits of security, so a 256-bit key gives about 85 bits, costly but no longer out of reach, while [RSA](node:rsa) is untouched. A 384-bit curve would then give the 128 bits people thought they had, which may explain why the NSA has pushed P-384 for years. [Read it on johndcook.com](https://www.johndcook.com/blog/2026/12/05/dlp-attack/)

## The Ups and Downs of Robot Sounds

*Naomi Fitter, on IEEE Spectrum, 5 December*

![A Universal Robots UR5 arm with a two finger gripper on a wheeled case, its touch screen controller below](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Cobot.jpg/960px-Cobot.jpg "Photo: GrowSkills Robotics, CC BY-SA 4.0, via Wikimedia Commons")

Fitter's lab at Oregon State tests what happens when robots beep instead of speak. Raising the pitch of a [UR5e](node:ur5) industrial arm made people rate it warmer and happier with no ceiling they could find, and a sound designer's pass made a TurtleBot's grinding wheels pleasant. Speech helps in short exchanges, but simple tones kept opinions of a so-so robot steadier over time. [Read it on IEEE Spectrum](https://spectrum.ieee.org/robot-sounds)

## Cracking the cryptogram in a Zürich law firm's window

*Doga Tekin, on dogatekin.com, 6 December*

Six panels of odd symbols have hung beside a Zürich tram stop for eleven years. Tekin transcribes them, spots repeated words that point to a simple substitution cipher of the [classical](node:classical-crypto) kind, and breaks it with simulated annealing scored on four-letter sequences, first in German, which fails, then in Latin, which works. The text turns out to be Ovid on the four ages of the world, and the closing panel names the artist and the firm in Latin puns. The page lets you run each step yourself. [Read it on dogatekin.com](https://www.dogatekin.com/blog/zurich-cryptogram/)
