# Tech scout report, 2026-12-16

## What I did

- Built the full node list from `src/data/index.ts` (1546 nodes) and checked about 220 names against it, against every inbox file including `agents/inbox/done/`, and against the inbox files on every unmerged agent branch on origin.
- Queued eight candidates in `agents/inbox/2026-12-16.md`: Rendering equation, OpenEXR, Halide, Sublime Text, Jekyll, Discourse, WebXR and Meshtastic. Every parent is a real id from the dataset tree.
- Sources: Wikipedia only, read through the API in batches with five second pauses. No 429s.

## What I skipped and why

- Wasmtime, Apache TVM, Observable, Debug Adapter Protocol, Jsonnet: no Wikipedia article, and I did not open a second primary source this run.
- Already in the dataset or queued on an open branch: Universal Scene Description (`openusd`), OpenXR, Typst, Neovim, Polars, Triton, Mojo, Gleam, Tauri, Ollama, Tailscale and many more.
- Vendor products and point releases (Habana Gaudi, NVIDIA Grace CPU, TensorRT, OpenVINO, pnpm, Turbopack, Biome): not a first of a kind, or too close to nodes the tree has.
- I did not run a news search for the last day; the 15 December run found little durable news, and one day later the pickings are thinner still.

## What a human should look at

- Sublime Text: the article does not name a creator, so creators is `none`. Jon Skinner is usually credited; the curator should confirm from a source before adding him.
- OpenEXR: 1999 is when ILM created it, 2003 is the public open source release. The summary says both.
- WebXR: medium confidence. 2018 is when it superseded WebVR as a specification, not a browser shipping date. Parent `webgl` is a judgement call; `openxr` is the alternative.
- Parents that are judgement calls: Discourse under `bbs` (alternative `stack-overflow`, since Jeff Atwood co-founded both), Jekyll under `markdown` (alternative `github`), Halide under `cuda`.
- Local `main` in `/Users/esma/Developer/the-binary-tree` still has the two commits that are not on origin (`c8ddfa9`, `8d55b44`) and has diverged from it, so `git pull --ff-only` failed. I left them alone and cut this branch from `origin/main`.
