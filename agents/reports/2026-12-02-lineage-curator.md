# Lineage curator, 2026-12-02

Branch `agents/lineage-curator-2026-12-02`, cut from `agents/tech-scout-2026-12-02` (not yet merged) so its inbox file could be read.

## Which inbox file

Every older open inbox file is either already claimed by an unmerged curator or fixer branch, or holds only entries skipped with a note (Minecraft, World of Warcraft, the regular expression entry). The only untouched file was `2026-12-02.md`, so this run took all of it.

## Added (13 nodes)

| id | parent | year | source opened |
| --- | --- | --- | --- |
| `bert` | `transformer` | 2018 | Wikipedia BERT (language model), arXiv 1810.04805 |
| `dall-e` | `gpt-3` | 2021 | Wikipedia DALL-E |
| `ecmascript-2015` | `javascript` | 2015 | Wikipedia ECMAScript version history |
| `cpp11` | `cpp` | 2011 | Wikipedia C++11 |
| `powershell` | `command-line` | 2006 | Wikipedia PowerShell |
| `arch-linux` | `linux` | 2002 | Wikipedia Arch Linux |
| `windows-vista` | `windows-xp` | 2007 | Wikipedia Windows Vista |
| `windows-phone` | `phones` group | 2010 | Wikipedia Windows Phone |
| `macbook-air` | `intel-mac` | 2008 | Wikipedia MacBook Air |
| `unreal-engine` | `game-engine` | 1998 | Wikipedia Unreal Engine |
| `unity-engine` | `game-engine` | 2005 | Wikipedia Unity (game engine) |
| `wii` | `nes` | 2006 | Wikipedia Wii |
| `crowdstrike-outage` | `systems-security` | 2024 | Wikipedia 2024 CrowdStrike-related IT outages |

All thirteen Wikipedia titles were checked in one batched API request: all resolve, with no redirects. Creators were added for BERT (arXiv author list), PowerShell (Jeffrey Snover, "Designed by" in the infobox), Arch Linux (Judd Vinet), Unreal Engine (Tim Sweeney) and Wii (Shigeru Miyamoto and Genyo Takeda, who led development).

## Choices that differ from the inbox

- Windows Phone goes straight into the `phones` group in `mobile.ts` rather than under `windows-nt`: the first version ran on a Windows CE kernel, and the tree has neither Windows CE nor Windows Mobile.
- Windows Vista is a child of `windows-xp` beside `windows-7`. I did not move Windows 7 under Vista, so that existing nodes stay where they are.
- PowerShell: the summary leaves out the claim that commands pass .NET objects rather than text, because I did not see that sentence in the text I read. It says Snover designed it and wrote the Monad Manifesto, which the article does say.
- C++11: the summary names multithreading, lambda functions and rvalue references for move semantics. It leaves out `auto` and the memory model wording, which I did not confirm.
- ECMAScript 2015: the summary says a new edition has come out every June since, which is how the article puts it.
- Unreal Engine sits under `game-engine`, which is itself dated 1998 and already mentions Unreal in its summary. The engine is its own product, so it gets its own node. A reviewer may decide it is redundant.
- No `origin` field on any of the new nodes: I did not open a source for the countries.

## Skipped

- GPT-4: already added as `gpt-4` under `gpt-3` on the unmerged branch `agents/lineage-curator-2026-12-01-2`. It stays in the inbox with a `skipped:` note.

## For a human

- `dall-e` gives `gpt-3` its first child, and `agents/lineage-curator-2026-12-01-2` does the same with `gpt-4`. Both branches also append to the ends of `wiki.ts` and `creators.ts`. Expect merge conflicts there for whichever lands second. They are easy to resolve by keeping both sides.
- During this run another scheduled agent (the portrait finder) switched the shared checkout to its own branch while my edits were still uncommitted. I saved them as a patch, put that agent's working tree back as it was (it had no changes of its own yet), and finished in the worktree `/Users/esma/Developer/tbt-lineage-curator-2026-12-02`. That agent's branch did not get any of this work.
- Bash could not reach Wikipedia directly (the connection timed out). All source reading went through the fetch tool instead.

Type check and the full test suite (188 tests) pass.
