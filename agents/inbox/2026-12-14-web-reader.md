# Web reader inbox, 2026-12-14

Three candidates named in the Gravity Linux update read this morning that the tree lacks. Wine, Fedora and Asahi were searched in `src/data`, in the inboxes (open and done) and on the open agent branches first, with no node. Wine appears only inside the summary of `proton`, and Fedora only inside the summary of `red-hat`. The facts below come from the sources listed, not from the post that led to them.

## Wine
- year: 1993
- kind: os
- era: personal
- parent: linux
- creators: Bob Amstadt, Eric Youngdale
- wikipedia: Wine_(software)
- summary: A free compatibility layer that runs Windows programs and games on Linux, macOS and FreeBSD by reimplementing the Windows interfaces rather than emulating a machine. Bob Amstadt and Eric Youngdale started it in 1993, working largely by black box reverse engineering.
- sources: https://en.wikipedia.org/wiki/Wine_(software), https://www.winehq.org/
- confidence: high
- found via: https://gravitylinux.org/blog/m4-release/
- note: `proton` is built on a patched Wine, so Proton could become a child of this node. The kind is a judgement call; it is a compatibility layer, closest to os among the allowed kinds.

## Fedora Linux
- year: 2003
- kind: os
- era: modern
- parent: red-hat
- creators: Fedora Project
- wikipedia: Fedora_Linux
- summary: The Linux distribution of the Fedora Project, first released as Fedora Core 1 on 4 November 2003 as a continuation of Red Hat Linux. It aims to ship new open source technology early and is now the upstream of CentOS Stream and Red Hat Enterprise Linux.
- sources: https://en.wikipedia.org/wiki/Fedora_Linux
- confidence: high
- found via: https://gravitylinux.org/blog/m4-release/

## Asahi Linux
- year: 2021
- kind: os
- era: modern
- parent: linux
- creators: Hector Martin, Alyssa Rosenzweig
- wikipedia: Asahi_Linux
- summary: A project that ports Linux to Apple silicon Macs by reverse engineering chips Apple does not document. Hector Martin announced it in December 2020 and began work in January 2021, the first alpha installer came in March 2022, and since 2023 its flagship system is Fedora Asahi Remix.
- sources: https://en.wikipedia.org/wiki/Asahi_Linux
- confidence: high
- found via: https://gravitylinux.org/blog/m4-release/
- note: `apple-silicon-mac` and `apple-m1` exist and could be cross referenced. Year 2021 is when work formally started; the announcement was December 2020.
