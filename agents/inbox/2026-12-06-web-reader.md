# Web reader inbox, 2026-12-06

Two candidates named in the Paleocomputing piece read this morning that the tree lacks. Each name was searched in `src/data` and in the inboxes (open and done) and on the open agent branches first, and the facts below come from the sources listed, not from the post that led to them. CHERI, also in the post, is already queued in `agents/inbox/2026-12-03.md` on the tech scout's branch.

## Lilith
- year: 1980
- kind: machine
- era: personal
- parent: xerox-alto
- creators: Niklaus Wirth, Richard Ohran
- wikipedia: Lilith (computer)
- summary: The workstation Niklaus Wirth's group at ETH Zurich built between 1978 and 1980 after Wirth had used the Xerox Alto on a sabbatical at PARC. It had a high resolution portrait screen, a mouse, windows and pop up menus, and all of its system software was written in Modula-2 and compiled to M-code that the bit-sliced hardware ran directly. Several hundred were in use by 1984, for teaching and for running the institute.
- sources: https://www.ethistory.ethz.ch/rueckblicke/departemente/dinfk/forschung/weitere_seiten/lilith/index_DE/popupfriendly/, https://en.wikipedia.org/wiki/Lilith_(computer)
- confidence: high
- found via: https://blog.aenix.io/paleocomputing-part-1-wirths-processor-and-project-oberon-5aba1a88e68a
- note: ETH's own history page (in German, from the ETH web archive) gives 1978 to 1980, the Alto as model, Richard Ohran as the hardware specialist and Modula-2 for all system software. The AMD 2901 processor and the count of several hundred by 1984 are from Wikipedia. A free photo exists: File:Lilith (computer).jpg, tomislav medak, CC BY 2.0. The parent is a judgment call: it descends from the Alto, but `modula-2` would also fit.

## Ceres
- year: 1987
- kind: machine
- era: personal
- parent: lilith
- creators: Niklaus Wirth, Hans Eberle, Beat Heeb
- wikipedia: Ceres (workstation)
- summary: The successor to Lilith at ETH Zurich, a workstation built around the National Semiconductor NS32000 on which Wirth and Jürg Gutknecht wrote the Oberon system. Ceres-3, the last revision, was made in larger numbers in Switzerland in 1990 and filled the institute's computer rooms while Oberon became its teaching language.
- sources: https://www.ethistory.ethz.ch/rueckblicke/departemente/dinfk/forschung/weitere_seiten/lilith/index_DE/popupfriendly/, https://en.wikipedia.org/wiki/Ceres_(workstation)
- confidence: medium
- found via: https://blog.aenix.io/paleocomputing-part-1-wirths-processor-and-project-oberon-5aba1a88e68a
- note: the year is uncertain. ETH's history page says Wirth built the Ceres line with Hans Eberle from 1984 and shows a Ceres-1 of about 1985; Wikipedia says 1987. The NS32000 processor is from Wikipedia only. If Lilith is not added first, the parent should be `xerox-alto`. Free photos exist: File:ETH-BIB-Ceres 2 Workstation-ETHZ INFK 0073 b.tif, ETH-Bibliothek, Stephan Bösch, CC BY-SA 4.0.
