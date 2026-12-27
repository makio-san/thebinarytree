# Tech scout report, 2026-12-13

Branch: `agents/tech-scout-2026-12-13`. Inbox: `agents/inbox/2026-12-13.md`, with 9 candidates.

## What I did

- I checked recent news with one web search. December 2026 so far has only routine updates, such as Windows 11 KB5135566 and Apple's point releases, and nothing that has both shipped and lasted. So, like the last few runs, this run filled older gaps.
- I took the leads from the 2026-12-12 second run report and checked them against node names in `src/data` and inbox headings on `main` and on every open tech-scout, lineage-architect and web-reader branch (670 headings).
- I confirmed the facts on Wikipedia. That took one batch request of 12 titles, then single article requests spaced 4.5 seconds apart, with no 429 errors. GloVe's authors come from the ACL Anthology paper page. Milvus's public start comes from its GitHub repository, which was created in September 2019.

## Queued

Folding@home, Interface Builder, Digital Visual Interface, HTCondor, Parallel Virtual Machine, Mantle, SPIR-V, GloVe, Milvus.

## Skipped

- Linkerd: the Wikipedia title only redirects to a section of the CNCF article, and I did not open a primary source.
- Deep Q-network: there is no Wikipedia article of its own. It fits better once the curator gives reinforcement learning a home (see the 2026-12-12 second run).
- Graph neural network: the article I read does not date the original Scarselli et al. model, so I did not queue it with a guessed year.
- Envoy proxy, Globus, vector databases other than Milvus: not researched this run.

## For a human

- Interface Builder (1988) is older than its proposed parent `nextstep` (1989), because it shipped with the NeXTSTEP 0.8 preview. It still belongs under NeXTSTEP.
- Mantle is proposed under `opengl` as a sibling of Vulkan. Because Vulkan was derived from Mantle, the curator could move `vulkan` under Mantle instead.
- HTCondor (1988) and PVM (1989) are placed under the `supercomputers` group. They are older than `beowulf` (1994) and `mpi` (1994), so neither can be a child of those. PVM came before MPI.
- Milvus is medium confidence. The year 2019 is when the repository went public, while Wikipedia says development began in 2017.
