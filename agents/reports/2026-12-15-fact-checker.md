# Fact-checker, 2026-12-15

Slice: the whole `robotics` branch (Robotics and Automation, `src/data/branches/robotics.ts`, 43 nodes including 5 groups), with its entries in `creators.ts` and `wiki.ts`. Not in the audit log before.

## Method

- Wikipedia titles: the 37 titles the branch uses, in one batched `action=query` request (`redirects=1`, disambiguation page prop). All resolve and none is a disambiguation page. Three are redirects: `Proportional-integral-derivative controller` to `PID controller` and `Numerical control` to `Computer numerical control` land on the right article; `Spot (robot)` now lands on a section, `Boston Dynamics#Spot` (see below).
- Facts: the plain text of 37 node articles plus 18 for people, companies and context (Victor Scheinman, Rethink Robotics, Richard E. Morley, John T. Parsons, ASEA, ABB Group, Industrial robot, 1973 in science, Intuitive Surgical, Willow Garage, Nicolas Minorsky, Sebastian Thrun and others). The first pass, one request every 5 seconds, drew HTTP 429 on 15 titles; those were fetched again one every 12 seconds with Retry-After honoured, and all came back 200.
- Tone: no em or en dashes in the branch, no marketing words found; every leaf has a summary.
- `tsc --noEmit` passes and `vitest run` passes (271 tests) before each commit.
- Worked in its own worktree, `/Users/esma/Developer/tbt-fact-checker-2026-12-15`, branched from `origin/main` (7dd5cae). The shared checkout's local `main` has diverged from `origin/main` (two local commits, 8d55b44 and c8ddfa9, not on origin), so `git pull --ff-only` failed there; it was left untouched.

## Fixed

| Node | Was | Now | Source |
| --- | --- | --- | --- |
| `asimo` | "the public face of robotics until it retired in 2018" | Honda stopped developing it in 2018 and retired it in 2022 (development ended July 2018, last appearance and retirement March 2022) | https://en.wikipedia.org/wiki/ASIMO |
| `spirit-opportunity` | "designed to last ninety days. Opportunity worked until 2018." | "ninety Martian days" (90 sols); Spirit worked until 2010 and Opportunity until 2018 | https://en.wikipedia.org/wiki/Mars_Exploration_Rover |
| `kiva` creators | Mick Mountz | Mick Mountz, Raffaello D’Andrea, Peter Wurman (the three founded it as Distrobot in 2003) | https://en.wikipedia.org/wiki/Amazon_Robotics |

## Doubts, not changed

- `irb-6` "the first microcomputer controlled, all electric industrial robot to be sold": the Industrial robot article says ASEA brought it to market in 1973 as "among the world's first" such robots (first two installed January 1974); the ABB Group article says ASEA was the first to put a microprocessor in an industrial robot. "The first" may stand for the microprocessor alone, not for "all electric". https://en.wikipedia.org/wiki/Industrial_robot, https://en.wikipedia.org/wiki/ABB_Group
- `puma` year 1978: the Victor Scheinman article says he sold the design to Unimation in 1977; neither it nor the PUMA article gives a launch year. https://en.wikipedia.org/wiki/Victor_Scheinman, https://en.wikipedia.org/wiki/Programmable_Universal_Machine_for_Assembly
- `delta-robot` year 1985: the article says "invented in the early 1980s" by Clavel's EPFL team; Demaurex licensed it in 1987. No source read ties it to 1985. https://en.wikipedia.org/wiki/Delta_robot
- `roomba` creators Colin Angle, Helen Greiner, Rodney Brooks: these are iRobot's founders; the Roomba article credits engineer Joe Jones with conceiving it in 1989. "The first mass market robot in homes" is not in the article. https://en.wikipedia.org/wiki/Roomba
- `ros` creators Morgan Quigley, Brian Gerkey: the ROS article says Eric Berger and Keenan Wyrobek led the Personal Robotics Program at Stanford and Willow Garage, building on Quigley's switchyard; Gerkey is not named in the history. The current pair may follow the 2009 ROS paper, which was not opened this run. https://en.wikipedia.org/wiki/Robot_Operating_System
- `da-vinci-surgical` creators Frederic Moll: the Intuitive Surgical article names Moll, John Freund and Robert Younge as the founders who wrote the business plan. https://en.wikipedia.org/wiki/Intuitive_Surgical
- `shakey` "A single move could take minutes of planning" and `a-star` "Now in every map app and video game": neither is in the articles read; the A* article says only "widely used in pathfinding". Consider softening. https://en.wikipedia.org/wiki/Shakey_the_robot, https://en.wikipedia.org/wiki/A*_search_algorithm

## Confirmed

R.U.R. (1920 play, robota as forced labour), Three Laws (1942, "Runaround"), Grey Walter's Elmer and Elsie (1948 to 1949, returned to recharge), numerical control (MIT servo control 1952; Parsons), Unimate (General Motors 1961, die castings), Stanford arm (Scheinman 1969, all electric), PLC (Modicon 084 built 1969, Morley), SCARA (first prototype 1978, Makino, Yamanashi), UR5 (2008, first commercially viable cobot; founders), Baxter (Rethink, Brooks, 2012), Shakey (1966 to 1972, first mobile robot to reason about its actions; Rosen, Nilsson), A* (1968, Hart, Nilsson, Raphael, for Shakey), WABOT-1 (1973, Ichiro Kato, first full scale humanoid), Honda P2 (December 1996, work from 1986, P1 kept secret), DARPA Grand Challenge (2004, Mojave, nobody finished), Stanley (won 2005, Thrun), Waymo (Google, January 2009; robotaxi service), Tesla Autopilot (first software release October 2015), Roomba (September 2002), Kiva (2003, Amazon 2012), Sojourner (1997, first wheeled rover on Mars), Curiosity (2012, RTG), Perseverance (2021, samples, Ingenuity), BigDog (2005, Boston Dynamics), Atlas (2013, backflip), Spot (revealed 2016, general sale June 2020), da Vinci (FDA cleared 2000, surgeon's console), PID (Minorsky 1922, ship steering), Kalman filter (Apollo), SLAM (Smith and Cheeseman 1986), OpenCV (Intel, public alpha 2000), ROS (Willow Garage, first commit November 2007), Velodyne (David Hall, DARPA races, 2007 sensors).

## Wikipedia titles worth a look

- `spot` uses `Spot (robot)`, which is now a redirect to the Spot section of `Boston Dynamics`. It works, but the panel will show the company article's summary and image. Not changed; run `npm run audit:wiki` before switching.
- `wabot-1` and `irb-6` have no entry in `WIKI_TITLES`; there is no standalone English article for either (`WABOT` is missing and `ASEA IRB` redirects to `ABB Group`).
