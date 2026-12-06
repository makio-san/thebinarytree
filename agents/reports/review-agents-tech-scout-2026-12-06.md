branch: agents/tech-scout-2026-12-06
reviewed-head: da9e5a246bde6961cf8d18a77ff895054df2036b
verdict: reject

## Reasons

1. **Eleven of the fourteen candidates are already queued on main.** The header says the list was checked against every inbox file, but it was checked only against open branches, not against the pending inbox files already on origin/main (4136c87). `git grep` on origin/main finds these entries in pending inbox files, not in `done/`:
   - Mach and seL4: `agents/inbox/2026-11-24.md`
   - PipeWire, Polars, Triton and Gleam: `agents/inbox/2026-11-29.md`
   - ROCm and Hugging Face: `agents/inbox/2026-11-29-2.md`
   - ML-DSA, Rust for Linux and Typst: `agents/inbox/2026-12-01-2.md`
2. **Several duplicates disagree with the queued entries,** so a curator would face two versions of one node: Mach (parent `unix` before, `bsd` now), seL4 (creators none before, Klein, Elphinstone and Heiser now), Polars (parent `pandas` before, `apache-arrow` now), ROCm (parent `opencl` before, `cuda` now), ML-DSA (parent `post-quantum` and no creators before, `ml-kem` and eight authors now), and Gleam (2016 before, 2024 now; Wikipedia gives first appearance 13 June 2016, with v1.0 on 4 March 2024).
3. **L4 overstates its source.** The summary says L4 "ran about twenty times faster than Mach". The cited Wikipedia article says its IPC was 20 times faster, not the kernel as a whole. A curator would copy this.
4. **Groq LPU** is dated 2016, which is the founding year of the company, not a product date, and neither cited source gives it. The 2026-12-01 scout report had already dropped it as too early.

## Fix

Keep only the new candidates (L4 with the IPC wording corrected, Language Server Protocol, and Groq LPU only with a product year from a source). Where the new entry improves on a queued one (for example seL4 creators or the Mach parent), say so as a note on the existing entry rather than queueing a second copy.

## Checked

- Two commits by makio-san with scoped Conventional Commit messages, no trailer or attribution. Only `agents/inbox/2026-12-06.md` and its report. No em or en dashes. Every entry cites a source and every proposed parent exists on main.
- Type check, 202 of 202 tests and the demo build pass on the tip. Merges cleanly into origin/main 4136c87.
- Opened for this review: Wikipedia Mach (kernel) (CMU, 1985, Rashid and Tevanian: correct), L4 microkernel family (Liedtke, 1993; the speed claim is about IPC), seL4 (proof 2009, open source 2014; no named creators), ML-DSA (FIPS 204, 13 August 2024: correct), Gleam (2016 first appearance), Rust for Linux (2020 start, Linux 6.1 in 2022: correct), Hugging Face (2016, New York; Semafor 3 September 2026 on the Nvidia deal: correct as worded), and the TechCrunch Groq piece (licensing deal and hires, no founding year).
