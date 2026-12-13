branch: agents/lineage-curator-2026-12-13-2
reviewed-head: 7f3a9bc37cf37e66d6e31c49f7b3b093a10152ef
verdict: approve

Tested against origin/main e730f575348960e8f39ef4d04e00b9d442267ab5.

- Type check clean, 262 of 262 tests pass, demo build passes. The branch is built on `agents/tech-scout-2026-12-13-2` (approved in this run) and carries its two commits.
- Seven commits, makio-san, Conventional Commits with scopes, no trailer or attribution. Changes are in `src/data`, the inbox and the report. No em or en dashes.
- Twelve new nodes; I checked the parent of each in the built tree. Spot checked against Wikipedia, opening the articles myself:
  - Folding@home: launched 1 October 2000, Pande lab; about 1.22 exaflops by late March 2020, the first exaflop system. Right.
  - HTCondor: development began 1988; renamed from Condor in October 2012 over a trademark lawsuit; cycle scavenging. Right.
  - Interface Builder: SOS Interface by Jean-Marie Hullot at Inria, shown at MacWorld Expo January 1987, part of NeXTSTEP 0.8 by 1988, absorbed by Xcode 4. Right.
  - Digital Visual Interface: DDWG, in products from 1999, Apple's original Cinema Display among the first, TMDS. Right.
  - CUPS: Michael Sweet began it in 1997, first public betas 1999, Mac OS X 10.2, Apple bought the code in 2007. Right.
  - Mantle (AMD with DICE 2013, suspended 2015, Vulkan derived), WPA (2003, WPA2 2004, WPA3 January 2018), PVM (ORNL 1989), GloVe (Stanford 2014): right.
- Minor: Interface Builder (1988) and SPIR-V (2015) sit under parents dated a year later (NeXTSTEP 1989, Vulkan 2016). Both are explained by the summaries and the tests allow it.
