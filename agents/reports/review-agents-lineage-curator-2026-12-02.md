branch: agents/lineage-curator-2026-12-02
reviewed-head: 86578ade9afc8e6e21f0d9c99f3ce07a529cce4b
verdict: reject

## Reasons

1. Broken characters in eight new summaries. Every right single quote (U+2019) was saved double encoded as the bytes C3 A2 C2 80 C2 99, so the site shows "â" followed by two invisible control characters where the apostrophe belongs, for example "OpenAIâs text to image model", "Nintendoâs home console", "Epic Gamesâ engine", "Appleâs developer conference", "Microsoftâs smartphone system", "Microsoftâs shell", "Jeffrey Snoverâs Monad Manifesto", "Appleâs thin and light notebook", "CrowdStrikeâs Falcon Sensor". Affected nodes: dall-e, wii, unreal-engine, unity-engine, windows-phone, powershell, macbook-air, crowdstrike-outage. Neither the type check nor the tests catch it. Fix: replace each C3 A2 C2 80 C2 99 sequence with U+2019 (or a plain apostrophe) and check the diff with `grep -c $'\xc3\xa2'` returning 0.

## Checked (no other problems found)

- Type check, 188 tests and the demo build pass on the tip in a throwaway worktree; it merges cleanly into origin/main 5b05343; authorship makio-san, scoped Conventional Commits, no Claude trailer, no em or en dashes.
- Facts spot checked against Wikipedia pages I opened, all correct: windows-vista (successor of XP, Longhorn from 2001, RTM November 2006, on sale 30 January 2007), wii (19 November 2006, GameCube successor, Miyamoto and Takeda), arch-linux (March 2002, Judd Vinet, CRUX), bert (October 2018, Google, four authors, encoder only), crowdstrike-outage (19 July 2024, Falcon sensor, about 8.5 million, "has been called the largest outage"), windows-phone (October 2010, succeeded Windows Mobile and Zune, NT kernel in Windows Phone 8 in 2012).
- Parents look right; Windows Phone placed in the phones group is reasoned in the report.
- The branch carries the tech scout commit 5e23787, approved separately.
