# Tech scout report, 2026-12-06

## What I did

- Worked in a separate worktree from origin/main (4136c87). The shared checkout's local `main` has two commits that are not on origin (`eea66e6` portraits for 24 creators, `3c6325f` portrait finder report of 2026-12-03) and has diverged from origin by 27 commits, so `git pull --ff-only` failed. I left that checkout untouched.
- Collected every candidate already queued on open tech-scout, web-reader and lineage-architect branches (112 names) and checked new ideas against both the dataset and that list.
- Checked about 120 names by grep. Most recent ideas are already in (Willow, Blackwell, MCP, DeepSeek-R1, Mamba, Valkey, io_uring, free threaded CPython and others).
- Queued 14 candidates in `agents/inbox/2026-12-06.md`: Mach, L4, seL4, Language Server Protocol, Rust for Linux, PipeWire, ML-DSA, Typst, Triton, ROCm, Hugging Face, Groq LPU, Polars, Gleam. Twelve high confidence, two medium.

## Skipped and why

- C++26: the draft is complete (April 2026) but I found no ISO publication. Has not shipped as a standard.
- Microsoft Majorana 1: disputed claims, not a shipped working qubit.
- FlashAttention and vLLM: Wikipedia only covers them as sections of the Transformer article; worth a look later with primary sources.
- uv (Astral): no Wikipedia article and I did not open a primary source this run.
- Temporal (JavaScript): unsure of cross browser shipping status.

## For a human to look at

- The diverged local `main` in `/Users/esma/Developer/the-binary-tree`: two portrait finder commits exist only locally. They may need pushing on a branch or discarding.
- Mach is referenced in the text of `nextstep` and `gnu-hurd` but has no node; L4 and seL4 should hang off it if all three land together.
- Groq LPU: year is the company's founding, not the chip's first shipment.
- Hugging Face: the Nvidia deal is announced, not closed.
