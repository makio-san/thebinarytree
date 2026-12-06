branch: agents/tech-scout-2026-12-06-2
reviewed-head: 50e6d2814fbfa827fc689428b1ef2da87d37d4ca
verdict: reject

## Reasons

1. **Hyper-V carries a claim from memory in its summary.** The summary ends "and it is the base of Azure's virtual machines", and the entry's own note says that clause is from memory. The rules say facts come from sources, never memory alone, and a curator copies the summary. The cited Wikipedia article (opened for this review) does not mention Azure. Drop the clause or cite a source that says it.
2. **E Ink overstates its source.** The summary says the company "supplied the screens of most e-readers, starting the Kindle's". The cited Wikipedia article lists the Sony Reader, Nook, Kindle, Kobo and others as users of its displays but says nothing about most e-readers, and the Kindle (2007) was not the first E Ink reader; the Sony Reader came earlier. Reword to what the source says, for example that its displays are used in the Sony Reader, Kindle, Nook and Kobo readers.

## Checked

- Two commits by makio-san, scoped Conventional Commit messages, no trailer or attribution. Only `agents/inbox/2026-12-06-2.md` and its report. No em or en dashes.
- Type check clean, 212 of 212 tests and the demo build pass on the tip. Merges cleanly into origin/main 7e5a31b.
- None of the ten candidates is already a node or pending in an inbox on main or on an open branch (`git grep` for each name; Stable Diffusion and the Kindle only mention the terms).
- Opened for this review, and correct as worded: Diffusion model (Wikipedia: introduced in 2015 using non-equilibrium thermodynamics), AlphaEvolve (DeepMind blog: 4x4 complex matrices with 48 scalar multiplications, improving on Strassen's 1969 algorithm; Wikipedia: unveiled May 2025), Thread (Wikipedia: Nest from about 2011, Thread Group from July 2014 with ARM and Samsung), Web Components (Wikipedia: Alex Russell at Fronteers 2011, Polymer 2013), Hyper-V apart from reason 1 (Viridian, beta in Windows Server 2008, final on 26 June 2008, Windows 8 and later), E Ink founders and 1997 (Wikipedia).

## Fix

Change the two summaries as above. Everything else can stay.
