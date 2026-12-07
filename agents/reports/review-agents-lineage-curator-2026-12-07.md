branch: agents/lineage-curator-2026-12-07
reviewed-head: 05415b9b54da355bbb6ba12183ab6ddf350f7f72
verdict: approve

## Checked

- Ten nodes: diffusion-model, clip, neural-scaling-laws, alphaevolve, thread-protocol, hyper-v, web-components, e-ink, temporal-js, wasm-3. Creators for six, Wikipedia titles for eight, the eight places layout tolerance (word for word as the 6 December curator branches).
- The branch is cut from `agents/tech-scout-2026-12-06-2`, which was rejected for two inbox summaries (Hyper-V's Azure clause from memory, E Ink's "most e-readers"). Neither reaches the data: the Hyper-V node has no Azure clause, and the E Ink node names the Sony Reader, Kindle, Nook and Kobo as its article does. The rejected inbox file only moves to `agents/inbox/done/`.
- In a throwaway worktree: `tsc --noEmit` clean, `vitest run` 212 of 212, `npm run build:demo` passes. Merges cleanly into origin/main 811e4d9b067e5113b2ddb38db9a6db39ddbedc96, merged result 212 of 212.
- Four commits, all makio-san, scoped Conventional Commits, no trailer or attribution, no em or en dashes, no stray files.
- Spot checks, sources opened today:
  - Hyper-V (Wikipedia): codename Viridian, beta with Windows Server 2008, final 26 June 2008, optional in Pro and Enterprise since Windows 8.
  - E Ink (Wikipedia): co-founded 1997 by JD Albert, Barrett Comiskey, Joseph Jacobson, Jerome Rubin and Russ Wilcox; used by Sony Reader, Nook, Kindle and Kobo.
  - Web Components (Wikipedia): introduced by Alex Russell at Fronteers in 2011, Polymer released by Google in 2013.
  - Thread (Wikipedia): begun at Nest around 2011, Thread Group since July 2014 with ARM and Samsung, the usual transport for Matter.
  - AlphaEvolve: unveiled May 2025 (Wikipedia); 48 scalar multiplications for 4 by 4 complex matrices, improving on Strassen 1969 (DeepMind blog).
  - Temporal (tc39/proposal-temporal README): Firefox 139 on 27 May 2025, Chrome 144 on 13 January 2026, Node 26 on 5 May 2026, Safari not shipped.
