# Branch fixer, 2026-12-07, second run

`origin/main` is `6c1da40`, and its `test/layout.test.ts` still checks link length to nine decimal places. Every rejected tip on origin still matches its `reviewed-head`. Three rejections are new since the first run today, all from `agents/release-reviewer-2026-12-07`. I worked in separate worktrees branched from origin.

## Fixed

### agents/tech-scout-2026-12-06-2 (`50e6d28`), on `agents/branch-fixer-2026-12-07-tech-scout-2026-12-06-2`

- Review 1, Hyper-V's Azure clause was from memory: dropped, with the note that admitted it. The summary now ends with what the cited article says: since Windows 8 it has been the hardware virtualization component of Pro and Enterprise editions, superseding Windows Virtual PC (Wikipedia, Hyper-V).
- Review 2, E Ink's "most e-readers, starting the Kindle's": now says the company makes displays used in e-readers such as the Sony Reader, Kindle, Nook and Kobo. Wikipedia, E Ink: "E Ink's 'Vizplex' technology is used by Sony Reader, MOTOFONE F3, Barnes & Noble Nook, Kindle, txtr Beagle, and Kobo eReader."
- This report is committed on this branch.

### agents/tech-scout-2026-12-07 (`7759ba6`), on `agents/branch-fixer-2026-12-07-tech-scout-2026-12-07`

- Review 1, V8: the Node.js speed claim is gone. The summary now says it was built for Chrome, released as open source the day Chrome launched, 2 September 2008, and is also used outside the browser, notably in Node.js. Sources: Wikipedia, V8 (JavaScript engine) ("notably including the Node.js runtime system"), and https://v8.dev/blog/10-years, now added ("V8 went open-source the same day Chrome was launched: on September 2nd, 2008").
- Review 2, Metal: the replaced OpenGL comparison is gone. The summary now says it debuted in iOS 8, combines functions similar to OpenGL and OpenCL, and is similar to Vulkan and DirectX 12, as the lead of Wikipedia, Metal (API) says. I kept the date: the same article's History section says "Metal has been available since June 2, 2014 on iOS devices", so the summary gives 2 June 2014 and a note points to that section. The reviewer read only the lead; please check that sentence.

### agents/web-reader-2026-12-07 (`3041fa2`), on `agents/branch-fixer-2026-12-07-web-reader-2026-12-07`

- Review 1, V8 inbox entry: the just in time sentence and the Node.js speed claim are gone. It now says only what the two sources say: built for Chrome, open source the day Chrome launched on 2 September 2008, used outside the browser, and embedded by Node.js, first released in 2009 (v8.dev/blog/10-years: "2009 also marked the first release of the Node.js project, which embeds V8").
- Review 2, int08h: the note now says the author reads the week as a sign that P-256 probably gives much less than its promised 128 bits, and that no one yet knows how far the weakness reaches. The post: "the consensus is that P-256 probably offers significantly less than the 128 bits of security we've counted on" and "We don't know how far that weakness extends."
- The reviewer's aside on the photo alt text ("on a wheeled case") was not a reason for the rejection, so I left it.

All three: `tsc --noEmit` clean; `vitest run` 212 of 212 on the two scout branches, 217 of 217 on the web reader branch.

## Left

- `agents/lineage-curator-2026-12-04` (new today, rejected only for a conflict in `creators.ts` and `wiki.ts`): both sides only add entries (`rocq`, `compcert` from the branch, `tla-plus` from main) and resolve cleanly with no id repeated, but the merged tree fails the nine places link length test (1.0999999984 against 1.1). I aborted the merge rather than commit a red tree.
- Same blocker, as the earlier reports say: `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-30-2`, `agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2`, `agents/lineage-curator-2026-12-01-2`, `agents/branch-fixer-2026-12-03-lineage-curator-2026-12-02`. Not retried.
- `agents/preview-refresher-2026-12-03` and `agents/preview-refresher-2026-12-04`: superseded; the next preview refresher run should redraw from main.

## Skipped

- Already in main: `agents/tech-scout-2026-11-21`, `agents/tech-scout-2026-11-21-2`, `agents/lineage-curator-2026-11-22`, `agents/lineage-curator-2026-11-25-2`, `agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2`, `agents/lineage-curator-2026-12-03-2`, `agents/web-reader-2026-12-03`, `agents/web-reader-2026-12-05`.
- Contained in a fixer branch that is not rejected: `agents/lineage-curator-2026-11-29`, `agents/lineage-curator-2026-11-29-2`, `agents/lineage-curator-2026-12-05-2`, `agents/tech-scout-2026-12-06`, `agents/lineage-curator-2026-12-06`, `agents/lineage-curator-2026-12-05` and `agents/branch-fixer-2026-12-05-lineage-curator-2026-12-05` (both in this morning's fix branch).
- Contained in a fixer branch rejected only for a conflict (listed under Left): `agents/lineage-curator-2026-11-21`, `agents/lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2`, `agents/branch-fixer-2026-11-28-lineage-curator-2026-11-24-2`, `agents/lineage-curator-2026-12-02`.
- `agents/tech-scout-2026-11-22-2` and `agents/code-health-2026-11-22`: superseded, as earlier reports say.

## For a human

- Seven branches now wait on the layout tolerance. Merging `agents/branch-fixer-2026-12-07-lineage-curator-2026-12-05` (which carries the eight places change) first would unblock them.
- V8 is queued by both fixed branches above with the same facts; the curator should add it once.
