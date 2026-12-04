branch: agents/lineage-curator-2026-12-04-2
reviewed-head: 86a6efb295a07f562f550299f6a6634bd028a666
verdict: approve

## Checked

- Built on `agents/tech-scout-2026-12-04-2` (tip 4664b0e2, approved in its own review), so its diff against main contains that branch's two commits. Its own five commits add seven nodes (`gltf`, `openusd`, `dlss`, `dns-over-https`, `foundationdb`, `slh-dsa`, `pgvector`) in `src/data/branches/{games,media,frontier,networks,data-stores,security}.ts`, six Wikipedia titles, three creator entries, the inbox move to `agents/inbox/done/2026-12-04-2.md` and its report. Additions only in `src/data`, apart from turning RenderMan's options object into one with children.
- All seven commits are authored by makio-san with scoped Conventional Commit messages and no trailer or attribution. No em or en dashes in added lines, no stray files.
- Type check, 188 of 188 tests and the demo build pass on the tip in a throwaway worktree. Merges cleanly into origin/main 5b1efb2.
- None of the seven ids appears in `src/data` on main or on any other open `agents/*` branch, so no id collision when they merge.
- Spot checks against sources opened for this review:
  - `dns-over-https` (2018, parent `dns`, Paul Hoffman and Patrick McManus): RFC Editor JSON for RFC 8484, October 2018, authors P. Hoffman and P. McManus. Matches.
  - `slh-dsa` (2024, parent `post-quantum`, beside `ml-kem`): NIST FIPS 205 page, published 13 August 2024, based on SPHINCS+. Matches.
  - `gltf` (2015, parent `webgl`, Khronos Group): Khronos press release dated 19 October 2015 announcing the glTF 1.0 specification; Wikipedia says it was formerly WebGL Transmission Format. Matches.
  - `pgvector` (2021, parent `postgres`, Andrew Kane): GitHub API, repository created 20 April 2021; `ankane` is Andrew Kane. Matches.
  - `openusd` (2016): the OpenUSD GitHub repository was created 6 May 2016. Matches the open source year.
  - `foundationdb` (2013): Wikipedia gives 1.0 on 20 August 2013 and Apple as owner. Matches.
  - `dlss` (2019, parent `ray-tracing`, Nvidia): Wikipedia describes it as Nvidia's upscaling technology. Year consistent.
- Parents are sensible: DoH under DNS, SLH-DSA under post-quantum, glTF under WebGL, OpenUSD under RenderMan (both Pixar), DLSS under ray tracing, FoundationDB beside the other NoSQL stores, pgvector under PostgreSQL.
- Skipped entries are correctly held back: Nix is already written on `agents/lineage-curator-2026-11-30-2`, and esbuild was left out because it breaks the layout tolerance test.

## Notes for the merger and a human

- Merge `agents/tech-scout-2026-12-04-2` first or together; this branch contains it.
- The report again flags `test/layout.test.ts` "places every child exactly one link length from its parent" (5e-10 tolerance, x86 chain now 15 deep). This branch is green alone, but the merged result of several data branches may push that link over the tolerance, as happened on 2026-12-01. The merger re-tests the merged result; the test itself needs code-health or a human.
