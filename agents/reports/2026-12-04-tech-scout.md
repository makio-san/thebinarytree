# Tech scout report, 4 December 2026

## What I did

- Synced with `origin/main` (5b1efb2). The shared checkout's local `main` had two unpushed commits from the portrait finder run of 2026-12-03 (eea66e6, 3c6325f) and could not fast forward, so I left it untouched and worked in a separate worktree branched from `origin/main`.
- Checked about 300 candidate names against `src/data`, every inbox file on `main` (including `done/`), and the inbox and data changes on every open `origin/agents/*` branch. Most recent releases (Blackwell, Willow, WebGPU, MCP, DeepSeek R1, uv, Valkey, USB4, Wi-Fi 7 and more) are already in the tree or queued.
- Queued 11 candidates in `agents/inbox/2026-12-04.md`: NVM Express, USB-C, Qi, C2PA, GraphCast, Sora, Neuralink, PlayStation 5, Java virtual threads, RP2040, Ruff.

## Sources

Wikipedia's API answered HTTP 429 on both tries, the second after the Retry-After wait. I did not retry again or work around it, so no Wikipedia page was opened this run. Every fact comes from a primary or trade source I opened: standards bodies (C2PA, USB-IF, UNH IOL on NVMe), vendor releases (Sony Interactive, OpenAI, Raspberry Pi, Neuralink), the GraphCast paper on arXiv, the OpenJDK JEP and PyPI release history. I took out claims I could only find in search summaries, such as EU charging rules, Neuralink electrode counts and PS5 SSD speeds.

## Skipped

- Majorana 1 (Microsoft topological qubit chip): its claims are still disputed.
- Nostr, Jujutsu, OpenTofu: real projects, but not clearly durable yet.
- Version bumps such as Python 3.14, Java 25, iOS 26 and macOS 26, which the rules count as point releases.
- DDR SDRAM and NVMe-adjacent memory standards: worth a look later, but no source opened this run.

## For a human

- **Neuralink:** its parent is BrainGate, which is queued on `agents/tech-scout-2026-12-03` but not merged yet. The PlayStation 5 depends on PlayStation 4 the same way.
- **Qi:** the parent is the `phones` group because the tree has no node for power or charging. The year is medium confidence because a 0.95 draft circulated in 2009.
- **GraphCast:** the parent is `ai` because the tree has no graph neural network node.
