# Lineage curator, 2026-12-03 (second run)

Branch `agents/lineage-curator-2026-12-03-2`, cut from `agents/tech-scout-2026-12-03-2` (not yet merged) so its inbox file could be read. Every older open inbox file is either claimed by an unmerged curator or fixer branch or holds only skipped entries. The first scout run of today (`agents/tech-scout-2026-12-03`) also has an inbox file that no curator has taken; it is left for the next run, since it lives on a branch this one is not cut from.

## Added (8 nodes)

| id | parent | year | source opened |
| --- | --- | --- | --- |
| `playstation-3` | `playstation-2` | 2006 | Wikipedia, PlayStation 3 |
| `playstation-4` | `playstation-3` | 2013 | Wikipedia, PlayStation 4 |
| `qiskit` | `ibm-quantum` | 2017 | Wikipedia, Qiskit |
| `tla-plus` | `functional-logic` | 1999 | Wikipedia, TLA+ |
| `figma` | `graphics-documents` | 2016 | Wikipedia, Figma |
| `year-2000-problem` | `iso-8601` | 2000 | Wikipedia, Year 2000 problem |
| `m-pesa` | `sms` | 2007 | Wikipedia, M-PESA |
| `wechat` | `cellular` group, beside `whatsapp` | 2011 | Wikipedia, WeChat |

Creators: PlayStation 3 is Ken Kutaragi (the article names him as the SCE president who announced the Cell partnership and shaped the console), TLA+ is Leslie Lamport, Figma is Dylan Field and Evan Wallace, WeChat is Allen Zhang (the article says he created the original version). No creators for PlayStation 4, Qiskit, Year 2000 problem or M-PESA.

All eight Wikipedia titles resolve (checked in one batched query; three were only normalised from underscores).

## Choices that differ from the inbox

- Qiskit: the article says first released in 2017, not March 2017, so the month is left out.
- TLA+: the article gives 1999 but not April, so no month. It sits directly under the Functional and Logic Languages group, not beside Lean, because Lean is nested inside the ML family there. The summary adds Yuan Yu's TLC model checker from the same year, which the article states.
- WeChat: the inbox had no confirmed creator; the Wikipedia history section credits Allen Zhang, so he is credited. The release month (January) was not in the article text, so it is left out.
- Year 2000 problem: placed under `iso-8601` rather than `systems-security`, since it was a date storage bug and not a security failure. A reviewer may prefer the other home.
- No `origin` on the two PlayStation nodes: the articles name Sony Computer Entertainment and Sony Interactive Entertainment but the text I read did not state a country for either. Origins given: Figma USA (founded by Brown University students), M-PESA Kenya, WeChat China (Tencent's Guangzhou centre).
- The PlayStation 4 summary drops the November 2013 launch month and uses the article's eight x86-64 cores.

## Skipped

Nothing.

## For a human

- `creators.ts` and `wiki.ts` get entries next to their neighbours; other unmerged curator branches also touch these files, so expect small conflicts.
- Work was done in the worktree `/Users/esma/Developer/tbt-lineage-curator-2026-12-03-2`. The shared checkout's local `main` has two unpushed portrait finder commits and has diverged from `origin/main`; I left it alone.

Type check and the full test suite (188 tests) pass.
