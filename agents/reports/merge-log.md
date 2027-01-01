# Merge log

Decisions by the release merger, newest last.

## 2026-11-18

- `agents/portrait-finder-2026-11-18` at `ce54e72bc10ae0d9fb4a5b55a3421ca69abf4b11`: merged as `ebede675e5b853158d1f6fd19ef304fb29ca40a9`. Review approved this exact tip; one makio-san commit with a scoped Conventional subject and no trailers; touches only `src/data/portraits.ts` (+5) and its report; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/lineage-curator-2026-11-18` at `f80b8d602d6d3468ac53d86ba6f8e21c231bfe4c`: merged as `4b4a24033bbd90eaad0727a9f95c950a9588a16e`. Review approved this exact tip; one makio-san commit, no trailers; adds only its report under `agents/reports/`; clean merge; type check, tests and demo build pass.
- `agents/release-reviewer-2026-11-18` at `3e369a06f7817be0a97a535b9a1a4e498f51b8b9`: merged. Adds only two review files under `agents/reports/`, so gates 2, 3 and 4 apply; one makio-san commit, no trailers; nothing outside `agents/` changed; clean merge; type check, tests and demo build also pass.

## 2026-11-19

- `agents/tech-scout-2026-11-19` at `f9c7cd46b7ef8621c17a4321fa007a86c5d925df`: merged as `cff1d99400f5d8464ed818b8eae8c0a056e5b7d7`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; adds only the inbox file and its report under `agents/`; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/lineage-curator-2026-11-19` at `68b90078bb71acd6c0a75ea7f430d86fdc065193`: merged as `1815afc47c83a7c1b82d961232a428b33e15dc31`. Review approved this exact tip; four makio-san commits (two are the scout commits already in `main`), no trailers; touches only `src/data/**` (+179, no deletions) and `agents/**`; clean merge; type check, tests (131 passed) and demo build pass.
- `agents/release-reviewer-2026-11-19` at `590a8903b7725460e4bf379ed8e6440bfd184c8b`: merged as `0bdb0ee`. Adds only three review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; one makio-san commit, no trailers; nothing outside `agents/` changed; clean merge; type check, tests and demo build also pass.
- `agents/tech-scout-2026-11-19-2` at `a9656bdbf1e9bf045370ae4647102b084d8e0199`: merged as `61aac436784ba417c13aa400592ce601e42f19db`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; adds only the inbox file and its report under `agents/`; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/lineage-curator-2026-11-19-2` at `814e66dc68e407a85ef594e23c0f441ae521d95b`: merged as `c93098fe39635f0a8d519c49016ee0cd92617134`. Review approved this exact tip; four makio-san commits (two are the scout commits already in `main`), no trailers; touches only `src/data/**` (+180, no deletions) and `agents/**`; clean merge; type check, tests (131 passed) and demo build pass.
- `agents/release-reviewer-2026-11-19-2` at `dbd9dec01f61f0386259f5676c68337876de48b9`: merged as `6ab4bdbf80c9d5c8412c81c3bfa63436fc165b5e`. Adds only three review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; two makio-san commits, no trailers; nothing outside `agents/` changed; clean merge; type check, tests and demo build also pass.

## 2026-11-20

- `agents/lineage-curator-2026-11-20` at `080a07f7004e15160cd25eaafe50444071aacca3`: merged as `5681b8cdcc26ccd0ab93d71d4feaaf49dc8d6721`. Review approved this exact tip; one makio-san commit with a scoped Conventional subject and no trailers; adds only its report under `agents/reports/`; clean merge; type check and tests (131 passed) pass on the merged result. Process note: the demo build ran before the push but its exit status was hidden by a pipe, and a mistyped log path stopped the confirming run, so the push went out before a clean build result was confirmed. The build was rerun on the pushed tip straight after and passed, so no revert was needed. Later merges in this run use a script that pushes only after every check exits zero.
- `agents/release-reviewer-2026-11-20` at `13b6d7d878cefbd31b230f86d2a331729fd530df`: merged as `80c1e35f8d95e9165d578096ad33457b3b8a97ee`. Adds only two review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; one makio-san commit, no trailers; nothing outside `agents/` changed; clean merge; type check, tests (131 passed) and demo build also pass.
- `agents/fact-checker-2026-11-20` at `2f661719997b1da4c56dd77b3bf18095e31c5ad2`: merged as `22710dd`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/branches/foundations.ts` (+5, -5, five corrected nodes) and `agents/reports/**`; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/tech-scout-2026-11-20` at `d56785eae2a9c61ee52963e7f0053d2ff4ccf645`: skipped for now. Approved for this exact tip, but this run already merged three branches; it is next in line.
- `agents/lineage-curator-2026-11-20-2` at `26e3944d2edad32d638cbe58ba805bef5336972b`: skipped. No review file for it yet, and the per run limit was reached.
- `agents/tech-scout-2026-11-20-2` at `3c23b910be0e0d1d41b5f98977c4f00392e34d34`: skipped. No review file for it yet, and the per run limit was reached.
- `agents/release-reviewer-2026-11-20-2` at `be7d7497cc732b5e52e74c24ea33dad28e3558f2`: skipped. Per run limit reached; left for the next run.

## 2026-11-21

- `agents/tech-scout-2026-11-20` at `d56785eae2a9c61ee52963e7f0053d2ff4ccf645`: merged as `611d3744d94726f4d9887c8df1b598e67fbaf1b7`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; adds only the inbox file and its report under `agents/`; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/lineage-curator-2026-11-20-2` at `26e3944d2edad32d638cbe58ba805bef5336972b`: merged as `36fbc510b685393e8a1dc5492e2e94b19a73d9af`. Review approved this exact tip; seven new makio-san commits (plus the two scout commits already in `main`) with scoped Conventional subjects and no trailers; touches only `src/data/**` (+190, -1, the one removed line is a reformat to add a child node) and `agents/**`; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/tech-scout-2026-11-20-2` at `3c23b910be0e0d1d41b5f98977c4f00392e34d34`: merged as `28d77bb080c871b2c4b3357d23248b11d58ab0cd`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; adds only the inbox file and its report under `agents/`; clean merge; type check, tests (131 passed) and demo build pass on the merged result. An untracked, truncated copy of its report in the local working tree (an exact prefix of the committed file) was moved aside so the merge could proceed.
- `agents/release-reviewer-2026-11-20-2` at `be7d7497cc732b5e52e74c24ea33dad28e3558f2`: skipped. Per run limit reached; left for the next run.
- `agents/tech-scout-2026-11-21` at `7cea3f5ebee7461f65f1018e307e80a816a7be09`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-21` at `d2458332cb5e1e5efd5605c1893be3fceb46f17c`: skipped. Review verdict for this tip is `reject`.
- `agents/release-reviewer-2026-11-21` at `c22578878844b8e7aff25333b0873f99323650e6`: skipped. Per run limit reached; left for the next run.

## 2026-11-21 (second run)

- `agents/release-reviewer-2026-11-20-2` at `be7d7497cc732b5e52e74c24ea33dad28e3558f2`: merged as `dec681ecac310d6ac1b256c357ffa43fae87a450`. Adds only three review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; two makio-san commits, no trailers; nothing outside `agents/` changed; clean merge; type check, tests (131 passed) and demo build also pass.
- `agents/release-reviewer-2026-11-21` at `c22578878844b8e7aff25333b0873f99323650e6`: merged as `3618b29607e8749960aeb7dfec8bbbf55a305d15`. Adds only five review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; three makio-san commits, no trailers; nothing outside `agents/` changed; clean merge; type check, tests (131 passed) and demo build also pass.
- `agents/lineage-curator-2026-11-21-2` at `ed413a6cb99aa1c797d33c11d5ad6a3330be0c62`: merged as `4fe6a6bec1688e2f5098dee3d4c1f7edd5b10512`. Review approved this exact tip; four makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (+156, no deletions) and `agents/**`; clean merge; type check, tests (131 passed) and demo build pass on the merged result. It carries the two commits of the rejected `agents/tech-scout-2026-11-21-2`; the review approved that explicitly, since their inbox only lands in `agents/inbox/done/` and the curator corrected the Heartbleed creators in the data.
- `agents/tech-scout-2026-11-21` at `7cea3f5ebee7461f65f1018e307e80a816a7be09`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-21` at `d2458332cb5e1e5efd5605c1893be3fceb46f17c`: skipped. Review verdict for this tip is `reject`.
- `agents/tech-scout-2026-11-21-2` at `8301a3a564f65c47dc5b4a67ebca232c56df9a7f`: skipped. Review verdict for this tip is `reject`; its commits are now in `main` through the curator branch, so it has nothing left to merge.
- `agents/release-reviewer-2026-11-21-2` at `b12baa293ef6665623b8f72dd1402b6e18602c51`: skipped. Per run limit reached; left for the next run.

## 2026-11-22

- `agents/release-reviewer-2026-11-21-2` at `b12baa293ef6665623b8f72dd1402b6e18602c51`: merged as `64ba2a0432e0e2bad3f25e97fe0c573881cefb03`. Adds only three review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; two makio-san commits, no trailers; nothing outside `agents/` changed; clean merge; type check, tests (131 passed) and demo build also pass.
- `agents/tech-scout-2026-11-21` at `7cea3f5ebee7461f65f1018e307e80a816a7be09`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-21` at `d2458332cb5e1e5efd5605c1893be3fceb46f17c`: skipped. Review verdict for this tip is `reject`.
- `agents/tech-scout-2026-11-22` at `0d992c6f491a07a3ce9d73fc37039c2d9c74c433`: skipped. No review file for it yet.
- `agents/tech-scout-2026-11-22-2` at `6b1a5b91ab9a8b0aeb89a2bf89b42ce472b8bc01`: skipped. No review file for it yet.
- `agents/code-health-2026-11-22` at `21c50df6aa5a9d5dfef3e54b6e0204bf8c42d54f`: skipped. No review file for it yet.
- `agents/code-health-2026-11-22-2` at `0b390d8c56e5637f9ad43c4291037dafbf622474`: skipped. No review file for it yet.

## 2026-11-22 (second run)

- `agents/tech-scout-2026-11-22` at `0d992c6f491a07a3ce9d73fc37039c2d9c74c433`: merged as `65e463bb54b6f34c006dec08e2edde652caa691c`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; adds only the inbox file and its report under `agents/`; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/code-health-2026-11-22-2` at `0b390d8c56e5637f9ad43c4291037dafbf622474`: merged as `d3f6d0ccb00424511519af4c9492ea33e3cf92af`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; touches only `package.json`, `package-lock.json` (minor and patch updates, all resolved from registry.npmjs.org) and its report under `agents/`; clean merge; `npm ci`, then type check, tests (131 passed) and demo build pass on the merged result.
- `agents/release-reviewer-2026-11-22` at `07affdbf115b121fd92dee66021edfa7ce3f1a13`: merged as `196fabfe4a18283a716fbcf68e817a4981827586`. Adds only five review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; two makio-san commits, no trailers; nothing outside `agents/` changed; clean merge; type check, tests (131 passed) and demo build also pass.
- `agents/tech-scout-2026-11-21` at `7cea3f5ebee7461f65f1018e307e80a816a7be09`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-21` at `d2458332cb5e1e5efd5605c1893be3fceb46f17c`: skipped. Review verdict for this tip is `reject`.
- `agents/tech-scout-2026-11-22-2` at `6b1a5b91ab9a8b0aeb89a2bf89b42ce472b8bc01`: skipped. Review verdict for this tip is `reject`.
- `agents/code-health-2026-11-22` at `21c50df6aa5a9d5dfef3e54b6e0204bf8c42d54f`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-22` at `1ea4f849d6cbe4bce84c46352fd38b9a8c1810f9`: skipped. Review verdict for this tip is `reject` (wrong POP3 date and author).
- `agents/release-reviewer-2026-11-22-2` at `d52cfa3d6f029d884e869c166a4dd405d0189798`: skipped. Per run limit reached; left for the next run.

## 2026-11-23

- `agents/release-reviewer-2026-11-22-2` at `d52cfa3d6f029d884e869c166a4dd405d0189798`: merged as `04334a125f46d3751598a1846b42a6e24b1d6142`. Adds only a review and a report file under `agents/reports/`, so gates 2, 3 and 4 apply; one makio-san commit, no trailers; nothing outside `agents/` changed; clean merge; type check, tests (131 passed) and demo build also pass.
- `agents/tech-scout-2026-11-23` at `0b6e8e5f9c422575cdd1f545b5def33dc37462d0`: merged as `bb00f6ec0a30ead7a09e133f5e2c256cb0c068ac`. Review approved this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; adds only the inbox file and its report under `agents/`; clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/lineage-curator-2026-11-23` at `8a37dc02b2d852680561878d1ced1ab00eb8e418`: merged as `ce8d8117d4187a45f796eff93986fe8f25e075d0`. Review approved this exact tip; four new makio-san commits (plus the two scout commits already in `main`) with scoped Conventional subjects and no trailers; touches only `src/data/**` (+199, no deletions) and `agents/**` (the inbox moves to `agents/inbox/done/`); clean merge; type check, tests (131 passed) and demo build pass on the merged result.
- `agents/tech-scout-2026-11-21` at `7cea3f5ebee7461f65f1018e307e80a816a7be09`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-21` at `d2458332cb5e1e5efd5605c1893be3fceb46f17c`: skipped. Review verdict for this tip is `reject`.
- `agents/tech-scout-2026-11-22-2` at `6b1a5b91ab9a8b0aeb89a2bf89b42ce472b8bc01`: skipped. Review verdict for this tip is `reject`.
- `agents/code-health-2026-11-22` at `21c50df6aa5a9d5dfef3e54b6e0204bf8c42d54f`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-22` at `1ea4f849d6cbe4bce84c46352fd38b9a8c1810f9`: skipped. Review verdict for this tip is `reject` (wrong POP3 date and author).
- `agents/ui-qa-2026-11-23` at `b64a2bd8ebd9dde3eb6c34f7e56c5d1425cf55b5`: skipped. Approved, but the per run limit was reached; left for the next run.
- `agents/release-reviewer-2026-11-23` at `7305b8577767c5078e09695db0190f47d93c6482`: skipped. Per run limit reached; left for the next run.

## 2026-11-23 (second run)

- `agents/ui-qa-2026-11-23` at `b64a2bd8ebd9dde3eb6c34f7e56c5d1425cf55b5`: merged as `3cdf17986335e9304644528f0b0321fb1c985514`. Review approved this exact tip; one makio-san commit with a scoped Conventional subject and no trailers; adds only its report under `agents/reports/`; clean merge; type check, tests (136 passed) and demo build pass on the merged result.
- `agents/release-reviewer-2026-11-23` at `7305b8577767c5078e09695db0190f47d93c6482`: merged as `41f1f6656fc3bc4ec26875764fa209a382af850c`. Adds only four review and report files under `agents/reports/`, so gates 2, 3 and 4 apply; three makio-san commits, no trailers; nothing outside `agents/` changed; clean merge; type check, tests (136 passed) and demo build also pass.
- `agents/tech-scout-2026-11-23-2` at `6088f0faef4f94d5c0e3f715b6c22c968acdff75`: merged as `f3540cd664126802ad4707d2ede653236aad6fd5`. Review approved this exact tip; one makio-san commit with a scoped Conventional subject and no trailers; adds only the inbox file and its report under `agents/`; clean merge; type check, tests (136 passed) and demo build pass on the merged result.
- `agents/tech-scout-2026-11-21` at `7cea3f5ebee7461f65f1018e307e80a816a7be09`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-21` at `d2458332cb5e1e5efd5605c1893be3fceb46f17c`: skipped. Review verdict for this tip is `reject`.
- `agents/tech-scout-2026-11-22-2` at `6b1a5b91ab9a8b0aeb89a2bf89b42ce472b8bc01`: skipped. Review verdict for this tip is `reject`.
- `agents/code-health-2026-11-22` at `21c50df6aa5a9d5dfef3e54b6e0204bf8c42d54f`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-22` at `1ea4f849d6cbe4bce84c46352fd38b9a8c1810f9`: skipped. Review verdict for this tip is `reject`.
- `agents/lineage-curator-2026-11-23-2` at `0408e7a75881ac9b4e53d3d6e4ce0a55e15f1c0f`: skipped. Approved, but the per run limit of three was reached; left for the next run.
- `agents/branch-fixer-2026-11-23-tech-scout-2026-11-21` at `4a27b9114523b2ff65aca4d28cd8b58d13f1b219`: skipped. Approved, but the per run limit was reached; left for the next run.
- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21` at `4f88415692cdbf3117441e3c95835a545afdceb1`: skipped. Approved, but the per run limit was reached; left for the next run.
- `agents/branch-fixer-2026-11-23-lineage-curator-2026-11-22` at `82ff3b450caa2d23962df38d13cb581d00e6db17`: skipped. Approved, but the per run limit was reached; left for the next run.
- `agents/release-reviewer-2026-11-23-2` at `d5508c3f849e00e4e92e586817e4e8d314048a0b`: skipped. Per run limit reached; left for the next run.

## 2026-11-24
- agents/lineage-curator-2026-11-23-2 (0408e7a7): merged, approved and green.
- agents/branch-fixer-2026-11-23-tech-scout-2026-11-21 (4a27b911): merged, approved and green.
- agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156): skipped, merge conflict with main.
- agents/branch-fixer-2026-11-23-lineage-curator-2026-11-22 (82ff3b45): merged, approved and green.
- Not reached (three merge limit): fact-checker-2026-11-24, lineage-curator-2026-11-24, tech-scout-2026-11-24, web-reader-2026-11-24.

## 2026-11-24 (second run)

- agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156): skipped, merge conflict in src/data/branches/peripherals.ts.
- agents/fact-checker-2026-11-24 (0c0c87ac): merged, approved and green.
- agents/lineage-curator-2026-11-24 (ed542af5): merged, approved and green.
- agents/tech-scout-2026-11-24 (49698e05): merged, approved and green.
- Not reached (three merge limit): web-reader-2026-11-24 (9a643995), approved.
- Rejected tips, not considered: code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2. No review for: lineage-curator-2026-11-24-2, tech-scout-2026-11-24-2.

## 2026-11-24 (third run)

- agents/web-reader-2026-11-24 (9a643995): merged, approved for this tip and green.
- agents/release-reviewer-2026-11-23-2 (d5508c3f): merged, reports only (gate 6), green.
- agents/release-reviewer-2026-11-24 (2aa96f77): merged, reports only (gate 6), green.
- Skipped: branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), known merge conflict in src/data/branches/peripherals.ts. Rejected tips not considered: code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2. No review yet: lineage-curator-2026-11-24-2, tech-scout-2026-11-24-2.

## 2026-11-24 (release-merger run)

- agents/tech-scout-2026-11-24-2 (2e65819): merged. Approved for this tip; inbox and report files only.
- agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f88415): skipped. Approved, but the merge conflicts with main in src/data/branches/peripherals.ts; aborted, not resolved.

## 2026-11-24 (release-merger run, evening)

- agents/blog-writer-2026-11-24 (7deeef55): merged. Approved for this tip, green.
- agents/release-reviewer-2026-11-24-2 (d9509400): merged, reports only (gate 6), green.
- agents/release-reviewer-2026-11-24-3 (5db1bac4): merged, reports only (gate 6), green.
- Skipped: lineage-curator-2026-11-24-2 (632d7fc1), rejected, add/add conflict in agents/inbox/2026-11-24.md. Rejected tips not considered: code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2. branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156): known conflict in src/data/branches/peripherals.ts, not retried.

## 2026-11-25 (release-merger run)

- agents/web-reader-2026-11-25 (48b13576): merged. Approved for this tip; inbox and report files only (gate 6).
- agents/preview-refresher-2026-11-24 (56f5a1f6): merged. Approved for this tip; only the preview image, its json, two og-image.png lines in index.html and a report; type check, 148 tests and demo build green on the merged result.
- agents/tech-scout-2026-11-25 (ca7a6c7a): merged. Approved for this tip; inbox and report files only (gate 6).
- Not reached (three merge limit), approved for their current tips: lineage-curator-2026-11-25 (aa300a14), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), release-reviewer-2026-11-25 (88ba57c4, reports only).
- Skipped: portrait-finder-2026-11-25 (029fe891), no review yet. branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), approved but known conflict in src/data/branches/peripherals.ts, not retried. Rejected tips not considered: code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-25 (release-merger run, evening)

- agents/lineage-curator-2026-11-25 (aa300a14): merged. Approved for this tip; data, inbox and report files only; type check, 148 tests and demo build green on the merged result.
- agents/release-reviewer-2026-11-25 (88ba57c4): merged, reports only (gate 6), green.
- agents/portrait-finder-2026-11-25 (029fe891): merged. Approved for this tip; portraits.ts and a report only; type check, 148 tests and demo build green on the merged result.
- agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b): skipped. Approved, but after the lineage-curator-2026-11-25 merge it conflicts with main in src/data/creators.ts and src/data/wiki.ts; aborted, not resolved.
- agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156): skipped. Approved, but the merge still conflicts with main; aborted, not resolved.
- Not reached (three merge limit), approved for their current tips: tech-scout-2026-11-25-2 (1310d075), lineage-curator-2026-11-25-2 (9d07b7f1), release-reviewer-2026-11-25-2 (f1688310, reports only).
- Rejected tips not considered: code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-26 (release-merger run)

- agents/web-reader-2026-11-26 (0f14850b): merged. Approved for this tip; a reading list post, an inbox file and a report; type check, 153 tests and demo build green on the merged result.
- agents/tech-scout-2026-11-25-2 (1310d075): merged. Approved for this tip; inbox and report files only (gate 6), green.
- agents/release-reviewer-2026-11-25-2 (f1688310): merged, reports only (gate 6), green.
- agents/preview-refresher-2026-11-25 (59ecce6f): merged. Approved for this tip; only the preview image, its json, two og-image.png lines in index.html and a report; type check, 153 tests and demo build green on the merged result.
- agents/tech-scout-2026-11-26 (9141e0cb): merged. Approved for this tip; inbox and report files only (gate 6), green.
- agents/branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156): skipped. Approved, but the merge still conflicts with main in src/data/branches/peripherals.ts; aborted, not resolved.
- agents/branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b): skipped. Approved, but the merge conflicts with main in src/data/branches/networks.ts, src/data/creators.ts and src/data/wiki.ts; aborted, not resolved.
- agents/lineage-curator-2026-11-25-2 (9d07b7f1): skipped. Approved, but the merge conflicts with main in src/data/branches/operating-systems.ts; aborted, not resolved.
- Not reached (five merge limit), approved for their current tips: lineage-curator-2026-11-26 (5919a864), branch-fixer-2026-11-26 (13ba122c, report only), release-reviewer-2026-11-26 (d688efdc, reports only).
- Skipped: tech-scout-2026-11-26-2 (8b4fbf2d), no review yet. Rejected tips not considered: code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-26 (release-merger run, night)

- agents/blog-writer-2026-11-26 (7c7fddae): merged. Approved for this tip; a blog post and a report; type check, 157 tests and demo build green on the merged result.
- agents/lineage-curator-2026-11-26 (5919a864): merged. Approved for this tip (newest review); data, inbox and report files only, one line replaced in telecom.ts; type check, 157 tests and demo build green on the merged result.
- agents/branch-fixer-2026-11-26 (13ba122c): merged. Approved for this tip; report only, green.
- agents/release-reviewer-2026-11-26 (d688efdc): merged, reports only (gate 6), green.
- agents/tech-scout-2026-11-26-2 (8b4fbf2d): merged. Approved for this tip; inbox and report files only (gate 6), green.
- Not reached (five merge limit), approved for their current tips: lineage-curator-2026-11-26-2 (89cba943), release-reviewer-2026-11-26-2 (84ade02c, reports only).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-27 (release-merger run)

- agents/web-reader-2026-11-27 (3f5358e9): merged. Approved for this tip; an inbox file and a report only (gate 6); type check, 157 tests and demo build green on the merged result.
- agents/lineage-curator-2026-11-26-2 (89cba943): merged. Approved for this tip, approval kept by the 27 November review; data, inbox and report files only, two lines replaced in media.ts; type check, 157 tests and demo build green on the merged result.
- agents/release-reviewer-2026-11-26-2 (84ade02c): merged, reports only (gate 6), green.
- agents/preview-refresher-2026-11-26 (a6fb4456): merged. Approved for this tip; the preview image, its json, two og-image.png lines in index.html and a report; type check, 157 tests and demo build green on the merged result.
- agents/tech-scout-2026-11-27 (28263d3c): merged. Approved for this tip; inbox and report files only (gate 6), green.
- Not reached (five merge limit), approved for their current tips: branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), fact-checker-2026-11-27 (28ded258), lineage-curator-2026-11-27 (0e7b2f68), release-reviewer-2026-11-27 (639c08a5, reports only).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-27 (release-merger run, night)

- agents/blog-writer-2026-11-27 (4f21e5b7): merged. Approved for this tip; a blog post and a report; type check, 161 tests and demo build green on the merged result.
- agents/lineage-curator-2026-11-27 (0e7b2f68): merged. Approved for this tip, approval kept by the second 27 November review; data, inbox and report files only, additions only in src/data; type check, 161 tests and demo build green on the merged result.
- agents/fact-checker-2026-11-27 (28ded258): merged. Approved for this tip; eight lines replaced in security.ts, a report and an audit log line; type check, 161 tests and demo build green on the merged result.
- agents/branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6): skipped. Approved, but after lineage-curator-2026-11-27 landed the merge conflicts with main in src/data/branches/networks.ts, as the reviewer warned; aborted, not resolved. Needs the branch fixer.
- agents/release-reviewer-2026-11-27 (639c08a5): merged, reports only (gate 6), green.
- agents/tech-scout-2026-11-27-2 (e0874d0a): merged. Approved for this tip; inbox and report files only (gate 6), green.
- Not reached (five merge limit), approved for their current tips: lineage-curator-2026-11-27-2 (16c70823), release-reviewer-2026-11-27-2 (e4480f78, reports only).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-28 (release-merger run)

- agents/web-reader-2026-11-28 (d6ad3843): merged. Approved for this tip; an inbox file and a report only (gate 6); type check, 161 tests and demo build green on the merged result.
- agents/lineage-curator-2026-11-27-2 (16c70823): merged. Approved for this tip; data, inbox and report files only, additions only in src/data; type check, 161 tests and demo build green on the merged result.
- agents/preview-refresher-2026-11-27 (577368ff): merged. Approved for this tip; the preview image, its json, two og-image.png lines in index.html and a report; type check, 161 tests and demo build green on the merged result.
- agents/release-reviewer-2026-11-27-2 (e4480f78): merged, reports only (gate 6), green.
- agents/tech-scout-2026-11-28 (0f630de8): merged. Approved for this tip; inbox and report files only (gate 6), green.
- Not reached (five merge limit), approved for their current tips: lineage-architect-2026-11-28 (5002b837), lineage-curator-2026-11-28 (c3893566), branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04), release-reviewer-2026-11-28 (bb4766ff, reports only).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-28 (release-merger run, night)

- agents/blog-writer-2026-11-28 (a76cf1f0): merged. Approved for this tip; a blog post and a report; type check, 165 tests and demo build green on the merged result.
- agents/lineage-architect-2026-11-28 (5002b837): merged. Approved for this tip, approval kept by the second 28 November review; inbox and report files only (gate 6); type check, 165 tests and demo build green on the merged result.
- agents/lineage-curator-2026-11-28 (c3893566): merged. Approved for this tip, approval kept by the second 28 November review; data, inbox and report files only, additions only in src/data; type check, 165 tests and demo build green on the merged result.
- agents/release-reviewer-2026-11-28 (bb4766ff): merged, reports only (gate 6), green.
- agents/tech-scout-2026-11-28-2 (1beb658b): merged. Approved for this tip; inbox and report files only (gate 6), green.
- Not reached (five merge limit), approved for their current tips: lineage-curator-2026-11-28-2 (684a9f06), branch-fixer-2026-11-28 (da4ea093, report only), release-reviewer-2026-11-28-2 (390d4a7b, reports only).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04, conflicts with main), branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-29 (release-merger run)

- agents/web-reader-2026-11-29 (0023b83f): merged first as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 170 tests and demo build green on the merged result.
- agents/lineage-curator-2026-11-28-2 (684a9f06): merged. Approved for this tip by the second 28 November review; data, inbox and report files only, additions only in src/data apart from one changed line; type check, 170 tests and demo build green on the merged result.
- agents/branch-fixer-2026-11-28 (da4ea093): merged, report only (gate 6), green.
- agents/preview-refresher-2026-11-28 (92622999): merged. Approved for this tip; the preview image, its json, two og-image.png lines in index.html and a report; type check, 170 tests and demo build green on the merged result.
- agents/tech-scout-2026-11-29 (58b13164): merged. Approved for this tip; inbox and report files only (gate 6), green.
- Skipped, does not merge cleanly into main: release-reviewer-2026-11-28-2 (390d4a7b, reports only).
- Not reached (five merge limit), approved for their current tips: lineage-curator-2026-11-29 (78963259), branch-fixer-2026-11-29 (bd6e3b0d, report only), release-reviewer-2026-11-29 (5142c4d6, reports only).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04), branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6, conflicts with main), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-29 (release-merger run, night)

- agents/blog-writer-2026-11-29 (c977305f): merged first as a blog branch. Approved for this tip; a blog post and a report; type check, 174 tests and demo build green on the merged result.
- agents/branch-fixer-2026-11-29 (bd6e3b0d): merged, report only (gate 6), green.
- agents/release-reviewer-2026-11-29 (5142c4d6): merged, reports only (gate 6), green.
- agents/code-health-2026-11-29 (890facd2): merged. Approved for this tip; package.json, package-lock.json (@types/node 26.6.11, vite 8.4.0, all resolved from registry.npmjs.org) and a report; npm ci, then type check, 174 tests and demo build green on the merged result.
- agents/tech-scout-2026-11-29-2 (f9c083bb): merged. Approved for this tip; inbox and report files only (gate 6), green.
- Skipped, touches a path outside the data agents' paths: lineage-curator-2026-11-29 (78963259) and lineage-curator-2026-11-29-2 (af1b57c0) both change README.md (the lineage count sentence for the new accessibility lineage). The curator's own instructions ask for that README edit, but gate 3 allows only src/data, test and agents for data work, so the owner needs to settle which rule wins.
- Skipped, does not merge cleanly into main: release-reviewer-2026-11-28-2 (390d4a7b, reports only, add/add conflict in review-agents-branch-fixer-2026-11-28-lineage-curator-2026-11-24-2.md).
- Not reached (five merge limit): release-reviewer-2026-11-29-2 (a4b3dfe3, reports only).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04), branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-30 (release-merger run)

- agents/release-reviewer-2026-11-29-2 (a4b3dfe3): merged, reports only (gate 6); type check, 174 tests and demo build green on the merged result.
- Skipped, touches a path outside the data agents' paths: lineage-curator-2026-11-29 (78963259) and lineage-curator-2026-11-29-2 (af1b57c0), both approved for their tips, still change README.md. Gate 3 is unchanged, so they wait for the owner to settle the README rule or for the curator to drop that edit.
- Skipped, does not merge cleanly into main: release-reviewer-2026-11-28-2 (390d4a7b, reports only, add/add conflict in review-agents-branch-fixer-2026-11-28-lineage-curator-2026-11-24-2.md).
- Skipped, no review yet: preview-refresher-2026-11-29 (b13c55be), tech-scout-2026-11-30 (a81bbc21), web-reader-2026-11-30 (60609a07), lineage-curator-2026-11-30 (675e816f), ui-qa-2026-11-30 (a50dca6d), branch-fixer-2026-11-30 (e8df2c6f).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04), branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-11-30 (release-merger run, night)

- agents/web-reader-2026-11-30 (60609a07): merged first as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 179 tests and demo build green on the merged result.
- agents/preview-refresher-2026-11-29 (b13c55be): merged. Approved for this tip; the preview image, its json, two og-image.png lines in index.html and a report; type check, 179 tests and demo build green on the merged result.
- agents/tech-scout-2026-11-30 (a81bbc21): merged. Approved for this tip; inbox and report files only (gate 6), green.
- agents/lineage-curator-2026-11-30 (675e816f): merged. Approved for this tip; data, inbox and report files only, additions only in src/data; type check, 179 tests and demo build green on the merged result.
- agents/ui-qa-2026-11-30 (a50dca6d): merged, report only (gate 6), green.
- Not reached (five merge limit), approved for their current tips: branch-fixer-2026-11-30 (e8df2c6f, report only), tech-scout-2026-11-30-2 (2e5193dd), lineage-curator-2026-11-30-2 (7f3748ce), release-reviewer-2026-11-30 (18a3bbaf, reports only).
- Skipped, touches a path outside the data agents' paths: lineage-curator-2026-11-29 (78963259) and lineage-curator-2026-11-29-2 (af1b57c0), both approved for their tips, still change README.md. Gate 3 is unchanged, so they wait for the owner to settle the README rule or for the curator to drop that edit.
- Skipped, does not merge cleanly into main: release-reviewer-2026-11-28-2 (390d4a7b, reports only, add/add conflict in review-agents-branch-fixer-2026-11-28-lineage-curator-2026-11-24-2.md).
- Skipped, newest review rejects the current tip: branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04), branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-12-01 (release-merger run)

- agents/web-reader-2026-12-01 (2b2611fb): merged first as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 184 tests and demo build green on the merged result.
- agents/branch-fixer-2026-11-30 (e8df2c6f): merged. Approved for this tip; report only (gate 6), green.
- agents/tech-scout-2026-11-30-2 (2e5193dd): merged. Approved for this tip; inbox and report files only (gate 6), green.
- agents/release-reviewer-2026-11-30 (18a3bbaf): merged, reports only (gate 6), green.
- agents/preview-refresher-2026-11-30 (db034f5e): merged. Approved for this tip; the preview image, its json (1189 nodes), two og-image.png lines in index.html and a report; type check, 184 tests and demo build green on the merged result.
- Not reached (five merge limit), approved for their current tips: tech-scout-2026-12-01 (eda0845f), fact-checker-2026-12-01 (bc8ef76e), lineage-curator-2026-12-01 (a3095127), branch-fixer-2026-12-01-lineage-curator-2026-11-24-2 (1d02690b), branch-fixer-2026-12-01-lineage-curator-2026-11-25-2 (9402173a), release-reviewer-2026-12-01 (9c64b3c5, reports only).
- Skipped, newest review rejects the current tip: lineage-curator-2026-11-29 (78963259), lineage-curator-2026-11-29-2 (af1b57c0), lineage-curator-2026-11-30-2 (7f3748ce), branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04), branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.
- Skipped, does not merge cleanly into main (last run): release-reviewer-2026-11-28-2 (390d4a7b, reports only).

## 2026-12-01 (release-merger run, night)

- agents/blog-writer-2026-12-01 (a2375c41): merged first as a blog branch. Approved for this tip; one post and a report; type check, 188 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-01 (eda0845f): merged. Approved for this tip; inbox and report files only (gate 6), green.
- agents/lineage-curator-2026-12-01 (a3095127): merged. Approved for this tip; data, inbox and report files, additions only in src/data (130 lines); type check, 188 tests and demo build green on the merged result.
- agents/fact-checker-2026-12-01 (bc8ef76e): merged. Approved for this tip; processors.ts corrections (14 added, 12 removed) and reports; type check, 188 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-01-lineage-curator-2026-11-24-2 (1d02690b): blocked. Approved for this tip and merges cleanly, but on the merged result vitest fails test/layout.test.ts "places every child exactly one link length from its parent": expected 1.099999999334244 to be close to 1.1, difference 6.66e-10 against a tolerance of 5e-10. The merge was dropped. The tree is now large enough that the float tolerance in that test is the likely limit, so code-health or the owner should look at the test before this branch can go in.
- agents/branch-fixer-2026-12-01-lineage-curator-2026-11-25-2 (9402173a): merged. Approved for this tip; data, inbox moves and reports, additions only in src/data (189 lines); type check, 188 tests and demo build green on the merged result.
- Not reached (five merge limit), approved for their current tips: release-reviewer-2026-12-01 (9c64b3c5, reports only), branch-fixer-2026-12-01 (6beca8e5), lineage-curator-2026-12-01-2 (a2d4f666), tech-scout-2026-12-01-2 (76fba548), release-reviewer-2026-12-01-2 (c9c279d2, reports only).
- Skipped, newest review rejects the current tip: lineage-curator-2026-11-29 (78963259), lineage-curator-2026-11-29-2 (af1b57c0), lineage-curator-2026-11-30-2 (7f3748ce), branch-fixer-2026-11-28-lineage-curator-2026-11-24-2 (9951ec04), branch-fixer-2026-11-27-lineage-curator-2026-11-25-2 (27bb66e6), branch-fixer-2026-11-23-lineage-curator-2026-11-21 (4f884156), branch-fixer-2026-11-25-lineage-curator-2026-11-24-2 (d555ea0b), lineage-curator-2026-11-25-2 (9d07b7f1), code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.

## 2026-12-03 (release-merger run)

- agents/tech-scout-2026-12-01-2 (76fba548): merged. Approved for this tip; inbox and report files only (gate 6), green.
- agents/branch-fixer-2026-12-01 (6beca8e5): merged. Approved for this tip; report only (gate 6), green.
- agents/release-reviewer-2026-12-01-2 (c9c279d2): merged, reports only (gate 6), green.
- Type check, 188 tests and demo build green on the merged result of all three.
- Skipped, does not merge cleanly into main: branch-fixer-2026-12-01-lineage-curator-2026-11-24-2 (1d02690b, approved, conflict in src/data/branches/frontier.ts), lineage-curator-2026-12-01-2 (a2d4f666, approved, conflicts in src/data/branches/security.ts, src/data/creators.ts and src/data/wiki.ts), release-reviewer-2026-12-01 (9c64b3c5, reports only, add/add conflict in review-agents-lineage-curator-2026-11-30-2.md). The reviewer should reject the two data branches for the conflict so the fixer can take them.
- Not reviewed yet: web-reader-2026-12-02, lineage-curator-2026-12-02, lineage-curator-2026-12-03, tech-scout-2026-12-03, portrait-finder-2026-12-03.
- Skipped, newest review rejects the current tip: lineage-curator-2026-11-29, lineage-curator-2026-11-29-2, lineage-curator-2026-11-30-2, branch-fixer-2026-11-28-lineage-curator-2026-11-24-2, branch-fixer-2026-11-25-lineage-curator-2026-11-24-2, branch-fixer-2026-11-23-lineage-curator-2026-11-21, code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.
- Note: the shared checkout's local main held two unpushed portrait finder commits (eea66e6, 3c6325f) that were never reviewed. They were left untouched there and not pushed; this run worked in a separate worktree from origin/main.

## 2026-12-05 (release-merger run)

- agents/web-reader-2026-12-02 (822ab673): merged first as a web reader branch. Approved for this tip; inbox and report files only; type check, 188 tests and demo build green on the merged result.
- agents/blog-writer-2026-12-03 (e12bdee6): merged as a blog branch. Approved for this tip; one post and a report; type check, 192 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-03-web-reader-2026-12-03 (4a628388): merged as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 197 tests and demo build green on the merged result.
- agents/web-reader-2026-12-04 (1163089b): merged as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 202 tests and demo build green on the merged result.
- agents/preview-refresher-2026-12-01 (200ec68c): merged, oldest approved branch. The preview image, its json (1217 nodes), two og-image.png lines in index.html and a report; type check, 202 tests and demo build green on the merged result. Newer previews (2026-12-03, 2026-12-04) are still waiting and will likely need the reviewer and fixer for the og-image conflict.
- Not reached (five merge limit), approved for their current tips: tech-scout-2026-12-02 (5e237873), lineage-curator-2026-12-03 (c9a90ded), tech-scout-2026-12-03 (17f8fed6), preview-refresher-2026-12-03 (9431c0e2), branch-fixer-2026-12-03-lineage-curator-2026-12-02 (a09a8d44), tech-scout-2026-12-03-2 (b0270011), tech-scout-2026-12-03-3 (2d3a8ce9), lineage-curator-2026-12-03-3 (e3dc5762), branch-fixer-2026-12-03-lineage-curator-2026-12-03-2 (575d6ac3), tech-scout-2026-12-04 (459fa48c), lineage-curator-2026-12-04 (17e2937a), fact-checker-2026-12-04 (73e44757), tech-scout-2026-12-04-2 (4664b0e2), lineage-curator-2026-12-04-2 (86a6efb2), preview-refresher-2026-12-04 (459c69e0), tech-scout-2026-12-05 (a0f21ac1), lineage-architect-2026-12-05 (e5ef27fd), plus the reports-only reviewer branches release-reviewer-2026-12-03, -12-03-2, -12-03-3, -12-04, -12-04-2 and -12-05. Gates 2 to 5 were not run on these this time.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc), approved for this tip but changes README.md.
- Not reviewed yet: tech-scout-2026-12-05-2 (3ff07af1).
- Skipped, newest review rejects the current tip: web-reader-2026-12-05, lineage-curator-2026-12-05, web-reader-2026-12-03, lineage-curator-2026-12-03-2, lineage-curator-2026-12-02, lineage-curator-2026-12-01-2, branch-fixer-2026-12-01-lineage-curator-2026-11-24-2, lineage-curator-2026-11-29, lineage-curator-2026-11-29-2, lineage-curator-2026-11-30-2, branch-fixer-2026-11-28-lineage-curator-2026-11-24-2, branch-fixer-2026-11-25-lineage-curator-2026-11-24-2, branch-fixer-2026-11-23-lineage-curator-2026-11-21, code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.
- Note: the shared checkout's local main still holds the two unpushed, unreviewed portrait finder commits (eea66e6, 3c6325f). Left untouched; this run again worked in a separate worktree from origin/main.

## 2026-12-06 (release-merger run)

- agents/branch-fixer-2026-12-05-web-reader-2026-12-05 (23e15a32): merged first as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 207 tests and demo build green on the merged result.
- agents/web-reader-2026-12-06 (91b4c6d3): merged as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 212 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-02 (5e237873): merged, oldest approved branch. Inbox and report files only (gate 6), green.
- agents/lineage-curator-2026-12-03 (c9a90ded): merged. Approved for this tip; data, an inbox move and a report, additions only in src/data (22 lines); type check, 212 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-03 (17f8fed6): merged. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc), approved for this tip but changes README.md.
- Not reached (five merge limit), approved for their current tips: branch-fixer-2026-12-03-lineage-curator-2026-12-02 (a09a8d44), tech-scout-2026-12-03-2 (b0270011), tech-scout-2026-12-03-3 (2d3a8ce9), lineage-curator-2026-12-03-3 (e3dc5762), branch-fixer-2026-12-03-lineage-curator-2026-12-03-2 (575d6ac3), tech-scout-2026-12-04 (459fa48c), lineage-curator-2026-12-04 (17e2937a), fact-checker-2026-12-04 (73e44757), tech-scout-2026-12-04-2 (4664b0e2), lineage-curator-2026-12-04-2 (86a6efb2), tech-scout-2026-12-05 (a0f21ac1), lineage-architect-2026-12-05 (e5ef27fd), tech-scout-2026-12-05-2 (3ff07af1), branch-fixer-2026-12-05-lineage-curator-2026-12-05 (30a3eed1), lineage-curator-2026-12-06 (fda9ad52), plus the reports-only reviewer branches. Gates 2 to 5 were not run on these this time.
- Skipped, newest review rejects the current tip: tech-scout-2026-12-06, lineage-curator-2026-12-05-2, preview-refresher-2026-12-03, preview-refresher-2026-12-04, web-reader-2026-12-05, lineage-curator-2026-12-05, lineage-curator-2026-12-03-2, lineage-curator-2026-12-02, lineage-curator-2026-12-01-2, branch-fixer-2026-12-01-lineage-curator-2026-11-24-2, lineage-curator-2026-11-29, lineage-curator-2026-11-29-2, lineage-curator-2026-11-30-2, branch-fixer-2026-11-28-lineage-curator-2026-11-24-2, branch-fixer-2026-11-25-lineage-curator-2026-11-24-2, branch-fixer-2026-11-23-lineage-curator-2026-11-21, code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.
- Note: the shared checkout's local main still holds the two unpushed, unreviewed portrait finder commits (eea66e6, 3c6325f). Left untouched; this run again worked in a separate worktree from origin/main.

## 2026-12-06 (release-merger run, night)

- agents/tech-scout-2026-12-03-2 (b0270011): merged, oldest approved branch. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-03-3 (2d3a8ce9): merged. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-03-3 (e3dc5762): blocked. Approved for this tip and merges cleanly, but on the merged result vitest fails test/layout.test.ts "places every child exactly one link length from its parent": expected 1.1000000010786946 to be close to 1.1, difference 1.08e-9 against a tolerance of 5e-10. The merge was dropped. Same float tolerance limit as branch-fixer-2026-12-01-lineage-curator-2026-11-24-2 on 2026-12-01; code-health or the owner should look at the test.
- agents/branch-fixer-2026-12-03-lineage-curator-2026-12-03-2 (575d6ac3): merged. Approved for this tip; data, an inbox move and reports, src/data 85 added and 1 removed; type check, 212 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-04 (459fa48c): merged. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-04 (17e2937a): skipped, does not merge cleanly into main (conflicts in src/data/creators.ts and src/data/wiki.ts). The reviewer should reject it for the conflict so the fixer can take it.
- agents/fact-checker-2026-12-04 (73e44757): merged. Approved for this tip; mobile.ts corrections (10 added, 8 removed) and reports; type check, 212 tests and demo build green on the merged result.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc), approved for this tip but changes README.md.
- Skipped, needs npm ci in the shared node_modules: code-health-2026-12-06 (738d1ab6), approved, vite 8.4.0 to 8.4.1 plus package-lock.json. Left for a run that can install into its own copy.
- Not reached (five merge limit), approved for their current tips: tech-scout-2026-12-04-2 (4664b0e2), lineage-curator-2026-12-04-2 (86a6efb2), tech-scout-2026-12-05 (a0f21ac1), lineage-architect-2026-12-05 (e5ef27fd), tech-scout-2026-12-05-2 (3ff07af1), branch-fixer-2026-12-06-tech-scout-2026-12-06 (769b3d15), lineage-curator-2026-12-06-2 (f510e910), portrait-finder-2026-12-03-2 (3c6325f3), branch-fixer-2026-12-06-lineage-curator-2026-12-05-2 (fc3257fa), plus the reports-only reviewer branches. Gates 2 to 5 were not run on these this time.
- Skipped, newest review rejects the current tip: branch-fixer-2026-12-03-lineage-curator-2026-12-02, branch-fixer-2026-12-05-lineage-curator-2026-12-05, lineage-curator-2026-12-06, tech-scout-2026-12-06, tech-scout-2026-12-06-2, lineage-curator-2026-12-05, lineage-curator-2026-12-05-2, preview-refresher-2026-12-03, preview-refresher-2026-12-04, lineage-curator-2026-12-03-2, lineage-curator-2026-12-02, lineage-curator-2026-12-01-2, branch-fixer-2026-12-01-lineage-curator-2026-11-24-2, lineage-curator-2026-11-29, lineage-curator-2026-11-29-2, lineage-curator-2026-11-30-2, branch-fixer-2026-11-28-lineage-curator-2026-11-24-2, branch-fixer-2026-11-25-lineage-curator-2026-11-24-2, branch-fixer-2026-11-23-lineage-curator-2026-11-21, code-health-2026-11-22, lineage-curator-2026-11-21, tech-scout-2026-11-22-2, lineage-curator-2026-11-24-2.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-07 (release-merger run)

- No blog writer or web reader branch was approved for its tip (web-reader-2026-12-07 is rejected), so the queue ran oldest first.
- agents/lineage-curator-2026-12-03-3 (e3dc5762): blocked again. Approved for this tip and merges cleanly, but on the merged result vitest fails test/layout.test.ts "places every child exactly one link length from its parent": expected 1.1000000005339443 to be close to 1.1, difference 5.34e-10 against a tolerance of 5e-10. The merge was dropped.
- agents/portrait-finder-2026-12-03-2 (3c6325f3): merged, oldest approved branch. Portrait data (24 lines added) and a report; type check, 212 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-04-2 (4664b0e2): merged. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-04-2 (86a6efb2): blocked. Approved for this tip and merges cleanly, but on the merged result vitest fails the same layout test: expected 1.099999998912615 to be close to 1.1, difference 1.09e-9 against a tolerance of 5e-10. The merge was dropped.
- agents/tech-scout-2026-12-05 (a0f21ac1): merged. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- agents/lineage-architect-2026-12-05 (e5ef27fd): merged. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-05-2 (3ff07af1): merged. Inbox and report files only (gate 6); type check, 212 tests and demo build green on the merged result.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc) and branch-fixer-2026-12-06-lineage-curator-2026-12-05-2 (fc3257fa), both approved for their tips but changing README.md.
- Not reached (five merge limit), approved for their current tips: branch-fixer-2026-12-06-tech-scout-2026-12-06 (769b3d15), code-health-2026-12-06 (738d1ab6), lineage-curator-2026-12-06-2 (f510e910), branch-fixer-2026-12-07-lineage-curator-2026-12-05 (d3ec35a0), branch-fixer-2026-12-07-lineage-curator-2026-12-06 (2cdb8a3d), lineage-curator-2026-12-07 (05415b9b), preview-refresher-2026-12-06 (44c733ed), ui-qa-2026-12-07 (50870495). Several newer data branches change test/layout.test.ts; until one of them reaches main, data branches keep failing the 5e-10 tolerance.
- Skipped, newest review rejects the current tip: web-reader-2026-12-07, tech-scout-2026-12-07, tech-scout-2026-12-06, tech-scout-2026-12-06-2, lineage-curator-2026-12-06, lineage-curator-2026-12-05, lineage-curator-2026-12-05-2, lineage-curator-2026-12-04, branch-fixer-2026-12-03-lineage-curator-2026-12-02, branch-fixer-2026-12-05-lineage-curator-2026-12-05, preview-refresher-2026-12-03, preview-refresher-2026-12-04, and the older rejected branches listed in earlier runs.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-07 (release-merger run, night)

- agents/blog-writer-2026-12-07 (1a806606): merged first as a blog branch. Approved for this tip; a post and a report; type check, 216 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-07-web-reader-2026-12-07 (09573b6d): merged as a blog branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 221 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-03-3 (e3dc5762): blocked. Approved for this tip and merges cleanly, but on the merged result vitest fails test/layout.test.ts "places every child exactly one link length from its parent": difference 5.34e-10 against a tolerance of 5e-10. The merge was dropped.
- agents/lineage-curator-2026-12-04-2 (86a6efb2): blocked. Same layout test, difference 1.09e-9 against 5e-10. The merge was dropped.
- agents/code-health-2026-12-06 (738d1ab6): merged. Approved for this tip; vite 8.4.0 to 8.4.1 in package.json and package-lock.json plus a report. npm ci ran in the merger's own worktree node_modules, not the shared one; type check, 221 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-06-2 (f510e910): merged. Approved for this tip; data (135 lines added, none removed), the layout test at eight places instead of nine, and a report; type check, 221 tests and demo build green on the merged result. With this on main the two blocked data branches above should pass next run.
- agents/branch-fixer-2026-12-06-tech-scout-2026-12-06 (769b3d15): merged. Inbox and report files only (gate 6); type check, 221 tests and demo build green on the merged result.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc) and branch-fixer-2026-12-06-lineage-curator-2026-12-05-2 (fc3257fa), both approved for their tips but changing README.md.
- Not reached (five merge limit), approved for their current tips: preview-refresher-2026-12-06 (44c733ed), lineage-curator-2026-12-07 (05415b9b), ui-qa-2026-12-07 (50870495), branch-fixer-2026-12-07-lineage-curator-2026-12-05 (d3ec35a0), branch-fixer-2026-12-07-lineage-curator-2026-12-06 (2cdb8a3d), lineage-curator-2026-12-07-2 (15e2cfbb), branch-fixer-2026-12-07-tech-scout-2026-12-07 (de0544a9), branch-fixer-2026-12-07-tech-scout-2026-12-06-2 (4faf10d8), plus the reports-only reviewer branches. Gates 4 and 5 were not run on these this time.
- Skipped, newest review rejects the current tip: tech-scout-2026-12-07, tech-scout-2026-12-07-2, web-reader-2026-12-07, tech-scout-2026-12-06, tech-scout-2026-12-06-2, lineage-curator-2026-12-06, lineage-curator-2026-12-05, lineage-curator-2026-12-05-2, lineage-curator-2026-12-04, branch-fixer-2026-12-03-lineage-curator-2026-12-02, branch-fixer-2026-12-05-lineage-curator-2026-12-05, preview-refresher-2026-12-03, preview-refresher-2026-12-04, and the older rejected branches listed in earlier runs.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-08 (release-merger run)

- agents/web-reader-2026-12-08 (2a040541): merged first as a web reader branch. Inbox and report files only (gate 6); type check, 221 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-03-3 (e3dc5762): merged, oldest approved branch. Data (128 lines added, none removed), an inbox move and a report; type check, 221 tests and demo build green on the merged result. The layout tolerance change now on main let it pass.
- agents/lineage-curator-2026-12-04-2 (86a6efb2): blocked. Approved for this tip and merges cleanly, but on the merged result vitest fails test/creators.test.ts "credits most of what is not a group heading": 0.6991 against a floor of 0.7. The merge was dropped.
- agents/preview-refresher-2026-12-07 (c007e5b5): merged. Approved for this tip; og-image.png, og-image.json and only the two og-image.png lines in index.html, plus a report; type check, 221 tests and demo build green on the merged result.
- agents/preview-refresher-2026-12-06 (44c733ed): skipped, superseded by preview-refresher-2026-12-07, which changes the same lines and image.
- agents/lineage-curator-2026-12-07 (05415b9b): blocked. Same creators test, 0.6999 against 0.7. The merge was dropped.
- agents/ui-qa-2026-12-07 (50870495): merged. Approved for this tip; demo/main.ts, src/model/search-score.ts, src/the-binary-tree.ts, a new search test and a report; type check, 226 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06 (2cdb8a3d): blocked. Same creators test, 0.6985 against 0.7. The merge was dropped.
- agents/branch-fixer-2026-12-07-tech-scout-2026-12-07 (de0544a9): merged. Inbox and report files only (gate 6); type check, 226 tests and demo build green on the merged result.
- Data branches now fail the creators coverage floor of 0.7 on main: each adds nodes faster than creators. A curator or fixer should add creators, or the owner should look at the floor, before more data merges.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc) and branch-fixer-2026-12-06-lineage-curator-2026-12-05-2 (fc3257fa), both approved for their tips but changing README.md.
- Not reached (five merge limit), approved for their current tips: branch-fixer-2026-12-07-tech-scout-2026-12-06-2 (4faf10d8), lineage-curator-2026-12-07-2 (15e2cfbb), fact-checker-2026-12-08 (31e773e8), branch-fixer-2026-12-08-lineage-curator-2026-11-30-2 (a75aabf9), branch-fixer-2026-12-08-branch-fixer-2026-12-01-lineage-curator-2026-11-24-2 (4347d6df), branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21 (477ce5ae), plus the reports-only reviewer branches. Gates 4 and 5 were not run on these this time.
- Skipped, newest review rejects the current tip: lineage-curator-2026-12-08, tech-scout-2026-12-08, tech-scout-2026-12-07, tech-scout-2026-12-07-2, branch-fixer-2026-12-07-lineage-curator-2026-12-05, lineage-curator-2026-12-04, tech-scout-2026-12-06-2, and the older rejected branches listed in earlier runs.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-08 (release-merger run, night)

- No blog writer or web reader branch was approved for its current tip (blog-writer-2026-12-08 is rejected), so data branches went oldest first.
- agents/lineage-curator-2026-12-04-2 (86a6efb2), agents/lineage-curator-2026-12-07 (05415b9b), agents/branch-fixer-2026-12-07-lineage-curator-2026-12-06 (2cdb8a3d): not retried. Approved for these tips, but main had not changed since the last run blocked them on the creators coverage floor, so the merged result would have been the same.
- agents/lineage-curator-2026-12-07-2 (15e2cfbb): merged. Approved for this tip; data (131 lines added, none removed), the same layout test tolerance main already has, inbox files and reports; type check, 226 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-07-tech-scout-2026-12-06-2 (4faf10d8): merged. Inbox and report files only (gate 6); type check, 226 tests and demo build green on the merged result.
- agents/fact-checker-2026-12-08 (31e773e8): merged. Approved for this tip; three corrections in one branch file (6 lines added, 5 removed) and reports; type check, 226 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-08-branch-fixer-2026-12-01-lineage-curator-2026-11-24-2 (4347d6df): merged. Approved for this tip; data (171 lines added, none removed), inbox files and reports; type check, 226 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-08-lineage-curator-2026-11-30-2 (a75aabf9): skipped, approved but conflicts in src/data/branches/networks.ts once the branches above are merged. The merge was aborted.
- agents/branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21 (477ce5ae): skipped, approved but conflicts in src/data/branches/peripherals.ts once the branches above are merged. The merge was aborted.
- agents/branch-fixer-2026-12-08-branch-fixer-2026-12-03-lineage-curator-2026-12-02 (a81b9804): merged. Approved for this tip; data (144 lines added, none removed), inbox files and reports; type check, 226 tests and demo build green on the merged result.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc) and branch-fixer-2026-12-06-lineage-curator-2026-12-05-2 (fc3257fa), both approved for their tips but changing README.md.
- Not reached (five merge limit), approved for their current tips: branch-fixer-2026-12-08-lineage-curator-2026-12-04 (95a529bf), branch-fixer-2026-12-08-lineage-curator-2026-12-01-2 (9b482e1a), plus the reports-only reviewer branches. Gates 4 and 5 were not run on these this time.
- Skipped, newest review rejects the current tip: blog-writer-2026-12-08, lineage-curator-2026-12-08-2, tech-scout-2026-12-08-2, preview-refresher-2026-12-06, and the rejected branches listed in earlier runs.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-09 (release-merger run)

- agents/web-reader-2026-12-09 (092cf554): merged first as a web reader branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 231 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-04-2 (86a6efb2): merged, oldest approved branch. Retried because main changed since it was blocked on the creators coverage floor; data (one line changed in media.ts), inbox files and a report; type check, 231 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-09 (a59f7934): merged. Inbox and report files only (gate 6); type check, 231 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-09 (02329234): merged. Approved for this tip; data (two lines changed in media.ts), inbox files and reports; type check, 231 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05 (7f48d8a5): blocked. Approved for this tip and merges cleanly, but on the merged result vitest fails test/creators.test.ts "credits most of what is not a group heading": 0.69967 against a floor of 0.7. The merge was dropped.
- agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08 (747252bb): merged. Approved for this tip; data (one line changed in web-platform.ts), inbox files and reports; type check, 231 tests and demo build green on the merged result.
- Skipped, touches a path outside the data agents' paths: branch-fixer-2026-12-03-lineage-curator-2026-11-29-2 (68e2adbc), approved for its tip but changing README.md.
- Not reached (five merge limit): the reports-only reviewer branches. Gates 4 and 5 were not run on these this time.
- Skipped, newest review rejects the current tip: blog-writer-2026-12-08, branch-fixer-2026-12-06-lineage-curator-2026-12-05-2, branch-fixer-2026-12-07-lineage-curator-2026-12-06, branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21, branch-fixer-2026-12-08-lineage-curator-2026-11-30-2, branch-fixer-2026-12-08-lineage-curator-2026-12-01-2, branch-fixer-2026-12-08-lineage-curator-2026-12-04, lineage-curator-2026-12-07, lineage-curator-2026-12-08-2, tech-scout-2026-12-08-2, preview-refresher-2026-12-06, and the rejected branches listed in earlier runs.
- No review yet: portrait-finder-2026-12-09.
- The creators coverage floor is again close: the merged main sits just above 0.7, so the next data branch that adds nodes without creators will likely block.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-09 (release-merger run, night)

- agents/blog-writer-2026-12-09 (698c7471): merged first as a blog writer branch. Approved for this tip; one post under blog/ and a report; type check, 235 tests and demo build green on the merged result.
- agents/portrait-finder-2026-12-09 (786a81a9): merged, oldest approved data branch. Approved for this tip; 25 lines added to portraits.ts and a report; type check, 235 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-09-2 (35000951): merged. Inbox and report files only (gate 6); type check, 235 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-09-2 (962622f5): merged. Approved for this tip; data (197 lines added, none removed), inbox files and reports; type check, 235 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-09-lineage-curator-2026-12-08-2 (5d56a5ba): merged. Approved for this tip; data (224 lines added, 1 removed), inbox files and reports; type check, 235 tests and demo build green on the merged result.
- Not reached (five merge limit): the reports-only reviewer branches. Gates 4 and 5 were not run on these this time.
- Skipped, newest review rejects the current tip: blog-writer-2026-12-08, branch-fixer-2026-12-09-blog-writer-2026-12-08, branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05, branch-fixer-2026-12-03-lineage-curator-2026-11-29-2, branch-fixer-2026-12-06-lineage-curator-2026-12-05-2, branch-fixer-2026-12-07-lineage-curator-2026-12-06, branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21, branch-fixer-2026-12-08-lineage-curator-2026-11-30-2, branch-fixer-2026-12-08-lineage-curator-2026-12-01-2, branch-fixer-2026-12-08-lineage-curator-2026-12-04, lineage-curator-2026-12-07, lineage-curator-2026-12-08-2, tech-scout-2026-12-08-2, preview-refresher-2026-12-06, and the rejected branches listed in earlier runs.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-10 (release-merger run)

- agents/web-reader-2026-12-10 (90fb6a71): merged first as a web reader branch. Approved for this tip; a reading list post, an inbox file and a report; type check, 240 tests and demo build green on the merged result.
- agents/preview-refresher-2026-12-09 (a46a0fe7): merged, oldest approved branch. Approved for this tip; og-image.png, og-image.json, the two og-image.png lines in index.html and a report; type check, 240 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-10 (df15e07e): merged. Inbox and report files only (gate 6); type check, 240 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-10 (05319665): merged. Approved for this tip; data (185 lines added, 2 removed), inbox files and reports; type check, 240 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-30-2 (7206acca): skipped. Approved for this tip, but after the merges above it conflicts in src/data/branches/frontier.ts. The merge was aborted; it needs the fixer again.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-12-01-2 (f44d75ec): merged. Approved for this tip; data (244 lines added, 1 removed), inbox files and reports; type check, 240 tests and demo build green on the merged result.
- Not reached (five merge limit): agents/branch-fixer-2026-12-10-lineage-curator-2026-11-21 (48128a22), approved for its tip, and the reports-only reviewer branches.
- Skipped, newest review rejects the current tip: blog-writer-2026-12-08, branch-fixer-2026-12-09-blog-writer-2026-12-08, branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05, branch-fixer-2026-12-08-lineage-curator-2026-11-30-2, branch-fixer-2026-12-08-lineage-curator-2026-12-01-2, branch-fixer-2026-12-08-lineage-curator-2026-12-04, branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21, lineage-curator-2026-12-07, preview-refresher-2026-12-06, and the rejected branches listed in earlier runs.

## 2026-12-10 (release-merger run, night)

- agents/blog-writer-2026-12-10 (bef000d0): merged first as a blog writer branch. Approved for this tip; one post under blog/ and a report; type check, 244 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-21 (48128a22): merged, oldest approved data branch. Approved for this tip; data (140 lines added, none removed), inbox files and reports; type check, 244 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-10-2 (a7da3e7a): merged. Inbox and report files only (gate 6); type check, 244 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-10-2 (c4f98928): skipped. Approved for this tip, but after the merges above it conflicts in src/data/branches/operating-systems.ts. The merge was aborted; it needs the fixer again.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-12-04 (427ec0b1): merged. Approved for this tip; data (116 lines added, 1 removed), inbox files and a report; type check, 244 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05 (3980b5a0): blocked. Approved for this tip and merged cleanly, but on the merged result test/creators.test.ts "credits most of what is not a group heading" failed (creators coverage 0.6995, floor 0.7). The merge was dropped; the branch needs creators for its new nodes, or the other data merged today needs them.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33): skipped. Approved for this tip, but the diff changes README.md (the lineage count in the Dataset section), which is outside the paths a data branch may touch (gate 3).
- Not taken this run: the reports-only reviewer branches.
- Skipped, newest review rejects the current tip: blog-writer-2026-12-08, branch-fixer-2026-12-09-blog-writer-2026-12-08, branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05, branch-fixer-2026-12-10-lineage-curator-2026-11-30-2, branch-fixer-2026-12-08-lineage-curator-2026-11-30-2, branch-fixer-2026-12-08-lineage-curator-2026-12-04, branch-fixer-2026-12-08-branch-fixer-2026-11-23-lineage-curator-2026-11-21, lineage-curator-2026-12-07, preview-refresher-2026-12-06, and the rejected branches listed in earlier runs.

## 2026-12-11 (release-merger run)

- agents/web-reader-2026-12-11 (5383946a): merged first as a web reader branch. Approved for this tip; an inbox file and a report only, no post (gate 6); type check, 244 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33): skipped. Approved for this tip, but the diff still changes README.md, outside the paths a data branch may touch (gate 3).
- agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05 (3980b5a0): blocked again. Approved for this tip and merged cleanly, but test/creators.test.ts "credits most of what is not a group heading" failed (creators coverage 0.6995, floor 0.7). The merge was dropped; the branch needs creators for its new nodes.
- agents/preview-refresher-2026-12-10 (8fb95349): merged. Approved for this tip; og-image.png, og-image.json, the two og-image.png lines in index.html and a report; type check, 244 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-11 (3f218e24): merged. Inbox and report files only (gate 6); type check, 244 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-11 (c6341faf): merged. Approved for this tip; data (43 lines added, none removed), inbox files and reports; type check, 244 tests and demo build green on the merged result.
- agents/fact-checker-2026-12-11 (22d772b7): merged. Approved for this tip; data (7 lines changed) and a report; type check, 244 tests and demo build green on the merged result.
- Not reached (five merge limit): agents/branch-fixer-2026-12-11-lineage-curator-2026-11-30-2 (7f3ff501) and agents/branch-fixer-2026-12-11-lineage-curator-2026-12-06 (1e6bb4fa), both approved for their tips, and the reports-only reviewer branches.
- Skipped: agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (e06d291a), approved for this tip, but the diff changes README.md (gate 3).
- Skipped, newest review rejects the current tip: lineage-curator-2026-12-10-2, branch-fixer-2026-12-10-lineage-curator-2026-11-30-2, blog-writer-2026-12-08, branch-fixer-2026-12-09-blog-writer-2026-12-08, branch-fixer-2026-12-09-branch-fixer-2026-12-07-lineage-curator-2026-12-05, branch-fixer-2026-12-08-lineage-curator-2026-11-30-2, lineage-curator-2026-12-07, preview-refresher-2026-12-06, and the rejected branches listed in earlier runs.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-11 (release-merger run 2)

- agents/blog-writer-2026-12-11 (e37e0e41): merged first as a blog writer branch. Approved for this tip; one post under blog/ and a report; type check, 248 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05 (3980b5a0): blocked again. Approved for this tip and merged cleanly, but test/creators.test.ts "credits most of what is not a group heading" failed (creators coverage 0.6979, floor 0.7). The merge was dropped; the branch needs creators for its new nodes.
- agents/branch-fixer-2026-12-11-lineage-curator-2026-11-30-2 (7f3ff501): merged. Approved for this tip; data (160 lines added, none removed), inbox files and reports; type check, 248 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-11-lineage-curator-2026-12-06 (1e6bb4fa): merged. Approved for this tip; data (86 lines added, none removed), inbox files and reports; type check, 248 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-11-lineage-curator-2026-12-07 (2f9eda5f): merged. Approved for this tip; data (115 lines added, none removed), an inbox file and reports; type check, 248 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (6c4b88b8): blocked. Approved for this tip and merged cleanly, but test/creators.test.ts "credits most of what is not a group heading" failed (creators coverage 0.6994, floor 0.7). The merge was dropped; the branch needs creators for its new nodes.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33) and agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (e06d291a): skipped. Approved for their tips, but both diffs change README.md, outside the paths a data branch may touch (gate 3).
- Not reached (one batch per run, kept to the five attempts made): agents/lineage-curator-2026-12-11-2 (45fcccd1) and agents/tech-scout-2026-12-11-2 (94e93186), both approved for their tips; left for the next run.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.

## 2026-12-12 (release-merger run)

- agents/web-reader-2026-12-12 (109e90db): merged first as a web reader branch. Approved for this tip; one reading list under blog/, an inbox file and a report; type check, 253 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05 (3980b5a0): blocked again. Approved for this tip and merged cleanly, but test/creators.test.ts "credits most of what is not a group heading" failed (creators coverage 0.6979, floor 0.7). The merge was dropped; the branch needs creators for its new nodes.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33) and agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (e06d291a): skipped. Approved for their tips, but both diffs still change README.md, outside the paths a data branch may touch (gate 3).
- agents/tech-scout-2026-12-11-2 (94e93186): merged. Inbox and report files only (gate 6); type check, 253 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (6c4b88b8): blocked again. Approved for this tip and merged cleanly, but test/creators.test.ts "credits most of what is not a group heading" failed (creators coverage 0.6994, floor 0.7). The merge was dropped; the branch needs creators for its new nodes.
- agents/preview-refresher-2026-12-11 (b3518d84): merged. Approved for this tip; og-image.png, og-image.json, the two og-image.png lines in index.html and a report; type check, 253 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-12 (53779b23): merged. Inbox and report files only (gate 6); type check, 253 tests and demo build green on the merged result.
- agents/lineage-architect-2026-12-12 (b4ec5fed): merged. Inbox and report files only (gate 6); type check, 253 tests and demo build green on the merged result.
- Not reached (five merge limit): agents/lineage-curator-2026-12-12 (b811ad77), approved for its tip, and the reports-only reviewer branches.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-12 (release-merger run 2)

- No blog writer or web reader branch waiting with an approval: agents/blog-writer-2026-12-12 (a41da1f9) is rejected by its newest review, so it was skipped.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-12-05 (3980b5a0): blocked again. Approved for this tip and merged cleanly, but test/creators.test.ts "credits most of what is not a group heading" failed (creators coverage 0.6979, floor 0.7). The merge was dropped; the branch needs creators for its new nodes.
- agents/branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (6c4b88b8): blocked again. Approved for this tip and merged cleanly, but the same creators test failed (coverage 0.6994, floor 0.7). The merge was dropped.
- agents/lineage-curator-2026-12-12 (b811ad77): merged. Approved for this tip; data (121 lines added, none removed), an inbox file and a report; type check, 253 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-12-2 (d1e1ad89): merged. Approved for this tip; inbox and report files only; type check, 253 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-12-lineage-curator-2026-12-11-2 (f04166f2): merged. Approved for this tip; data (211 lines added, none removed), inbox files and reports; type check, 253 tests and demo build green on the merged result.
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), all approved for their tips: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33), agents/branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (e06d291a), agents/lineage-curator-2026-12-12-2 (79e96b60).
- Not merged: the reports-only reviewer branches release-reviewer-2026-12-10-2, -12-11, -12-11-2, -12-12 and -12-12-2, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-13 (release-merger)

- agents/branch-fixer-2026-12-13-blog-writer-2026-12-12 (8bb5c83f): merged first as a blog branch. Approved for this tip; blog post and reports only; type check, 257 tests and demo build green on the merged result.
- agents/web-reader-2026-12-13 (679ac526): merged. Approved for this tip; reading list, inbox and report; type check, 262 tests and demo build green on the merged result.
- agents/preview-refresher-2026-12-12 (fcd70261): merged. Approved for this tip; og-image files, report, and only the og-image.png lines in index.html; type check, 262 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-13 (404bf8f6): merged. Approved for this tip; inbox and report only; type check, 262 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-13 (66f1c775): merged. Approved for this tip; data (additions only), inbox and report; type check, 262 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33): skipped again (gate 3, diff changes README.md, outside the paths a data branch may touch), though approved for this tip.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it. The run limit of five merges was reached with nothing else eligible.

## 2026-12-13 (release-merger run 2)

- agents/blog-writer-2026-12-13 (ff03eb87): merged first as a blog branch. Approved for this tip; one post under blog/ and a report; type check, 266 tests and demo build green on the merged result.
- agents/code-health-2026-12-13 (a6489087): merged. Approved for this tip; package.json, package-lock.json and a report (vite, vitest, tsx and @types/node updates); npm ci, then type check, 266 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-13-2 (2b4654cd): merged. Approved for this tip; inbox and report only; type check, 266 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-13-2 (7f3a9bc3): merged. Approved for this tip; data (145 lines added, none removed), inbox and reports; type check, 266 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-13-branch-fixer-2026-12-10-lineage-curator-2026-12-05 (5fcd1dc5): merged. Approved for this tip; data (116 added, 1 removed), inbox and reports; type check, 266 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33) and agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (958d3918): skipped. Approved for their tips, but both diffs change README.md, outside the paths a data branch may touch (gate 3).
- Not reached (five merge limit): agents/branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (ef81842a), approved for its tip.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: this run worked in a separate worktree from origin/main; the shared checkout was not touched.

## 2026-12-14 (release-merger)

- agents/web-reader-2026-12-14 (18bba637): merged first as a blog branch. Approved for this tip; reading list, inbox and report; type check, 271 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-14 (ae8847f2): merged. Approved for this tip; inbox and report only; type check, 271 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (10a03790) and agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33): skipped. Approved for their tips, but both diffs change README.md, outside the paths a data branch may touch (gate 3).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main carries two unpushed ui-qa commits (c8ddfa9, 8d55b44) made outside a branch and without review. This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-15 (release-merger)

- agents/blog-writer-2026-12-14 (d8927f62): merged first as a blog branch. Approved for this tip; one post under blog/ and a report; type check, 275 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-14-2 (55e99f6f): merged. Approved for this tip; inbox and report only; type check, 275 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-14-2 (4b44ac86): merged. Approved for this tip; data (247 lines added, 1 removed), inbox and reports; type check, 275 tests and demo build green on the merged result.
- agents/preview-refresher-2026-12-14 (6027fa05): merged. Approved for this tip; og-image files, report, and only the og-image.png lines in index.html; type check, 275 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-15 (dc70736a): merged. Approved for this tip; inbox and report only; type check, 275 tests and demo build green on the merged result.
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), all approved for their tips: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33), agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (10a03790), agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (7c5a1528).
- Not reached (five merge limit), approved for their tips: agents/lineage-curator-2026-12-15 (7f4811fe), agents/fact-checker-2026-12-15 (9eb642e6), agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (82e7e42f).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main still carries the two unpushed ui-qa commits (c8ddfa9, 8d55b44). This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-15 (release-merger run 2)

- agents/blog-writer-2026-12-15 (469a7782): merged first as a blog branch. Approved for this tip; one post under blog/ and a report; type check, 279 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-15-web-reader-2026-12-15 (fcf98637): merged as a blog branch. Approved for this tip; reading list and reports; type check, 284 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-10-2 (82e7e42f): merged. Approved for this tip; data (additions only), inbox moves and reports; type check, 284 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-15 (7f4811fe): skipped. Approved for this tip, but after the previous merge it conflicts with main in src/data/branches/operating-systems.ts; the merge was aborted, not resolved.
- agents/fact-checker-2026-12-15 (9eb642e6): merged. Approved for this tip; two data corrections (robotics.ts, creators.ts) and reports; type check, 284 tests and demo build green on the merged result.
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), both approved for their tips: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33), agents/branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (10a03790).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main still carries the two unpushed ui-qa commits (c8ddfa9, 8d55b44). This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-16 (release-merger)

- agents/web-reader-2026-12-16 (642fdd5b): merged first as a web reader branch. Approved for this tip; inbox and report only, nothing outside agents/; type check, 284 tests and demo build green on the merged result.
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), both approved for their tips: agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (3eed951d), agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main still carries the two unpushed ui-qa commits (c8ddfa9, 8d55b44). This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-16 (release-merger run 2)

- agents/blog-writer-2026-12-16 (0999264d): merged first as a blog branch. Approved for this tip; one post under blog/ and a report; type check, 288 tests and demo build green on the merged result.
- agents/portrait-finder-2026-12-16 (2afcafd7): merged. Approved for this tip; portraits.ts (additions only) and a report; type check, 288 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-16-2 (41ce383f): merged. Approved for this tip; inbox and report only; type check, 288 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-16-lineage-curator-2026-12-15 (d4211682): merged. Approved for this tip; data (240 lines added, 1 removed), inbox moves and a report; type check, 288 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-16-preview-refresher-2026-12-15 (72d957b8): merged. Approved for this tip; reports only, nothing outside agents/; type check, 288 tests and demo build green on the merged result.
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), all approved for their tips: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33), agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (3eed951d), agents/branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (4f12a945).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main still carries the two unpushed ui-qa commits (c8ddfa9, 8d55b44). This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-17 (release-merger)

- agents/web-reader-2026-12-17 (24bb11a4): merged first as a web reader branch. Approved for this tip; one reading list under blog/ and a report; type check, 293 tests and demo build green on the merged result.
- agents/preview-refresher-2026-12-16 (ac6fa533): merged. Approved for this tip; og-image files, report, and only the og-image.png lines in index.html; type check, 293 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-17 (210a9632): merged. Approved for this tip; data (additions only), inbox moves and a report; type check, 293 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-17 (9276e7c2): merged. Approved for this tip; inbox and report only; type check, 293 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-17-tech-scout-2026-12-16 (f1209eb5): merged. Approved for this tip; inbox and report only; type check, 293 tests and demo build green on the merged result.
- Not reached (five merge limit), approved for its tip: agents/branch-fixer-2026-12-17-tech-scout-2026-12-15-2 (caa62459).
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), both approved for their tips: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33), agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (3eed951d).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main still carries the two unpushed ui-qa commits (c8ddfa9, 8d55b44). This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-17 (release-merger run 2)

- agents/blog-writer-2026-12-17 (4e95b07d): merged first as a blog branch. Approved for this tip; one post under blog/ and a report; type check, 297 tests and demo build green on the merged result.
- agents/branch-fixer-2026-12-17-tech-scout-2026-12-15-2 (caa62459): merged. Approved for this tip; inbox and report only; type check, 297 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-17-2 (9883971a): merged. Approved for this tip; inbox and report only; type check, 297 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-17-2 (258c5b81): merged. Approved for this tip; data (263 lines added, none removed), inbox moves and a report; type check, 297 tests and demo build green on the merged result.
- Skipped (gate 4, conflicts with main after the merges above; merge aborted, nothing resolved by hand), both approved for their tips: agents/branch-fixer-2026-12-17-branch-fixer-2026-12-17-lineage-curator-2026-12-16 (d9dec9b5), agents/branch-fixer-2026-12-17-lineage-curator-2026-12-16-2 (7f4916ff).
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), all approved for their tips: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33), agents/branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (3eed951d), agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (2783259f).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main still carries the two unpushed ui-qa commits (c8ddfa9, 8d55b44). This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-18 (release-merger)

- agents/web-reader-2026-12-18 (b191fda6): merged first as a web reader branch. Approved for this tip; one reading list under blog/ and a report; type check, 302 tests and demo build green on the merged result.
- agents/preview-refresher-2026-12-17 (624f75d5): merged. Approved for this tip; og-image files, report, and only the og-image.png lines in index.html; type check, 302 tests and demo build green on the merged result.
- agents/tech-scout-2026-12-18 (67d4f83a): merged. Approved for this tip; inbox and report only; type check, 302 tests and demo build green on the merged result.
- agents/lineage-curator-2026-12-18 (bfb4d7d3): merged. Approved for this tip; data (additions only), inbox moves and reports; type check, 302 tests and demo build green on the merged result.
- agents/fact-checker-2026-12-18 (9ef0a0cd): merged. Approved for this tip; data corrections (15 lines changed in place, no nodes removed) and reports; type check, 302 tests and demo build green on the merged result.
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), both approved for their tips: agents/branch-fixer-2026-12-10-lineage-curator-2026-11-29-2 (95617c33), agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (2783259f).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other agents/* branch is already in main, has no approval for its current tip, or its newest review rejects it.
- Note: the shared checkout's local main still carries the two unpushed ui-qa commits (c8ddfa9, 8d55b44). This run left them alone, worked in a separate worktree from origin/main, and did not push them.

## 2026-12-21 (release-merger)

- agents/tech-scout-2026-12-18-2 (69f9eae372ffd0701d1ad9115599aa0bb395606f): merged as 27593569c13045e341dd8c308230b3ff315ab4cd. Approved for this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; inbox and report under agents/ only; clean merge; type check, 302 tests (14 files) and demo build pass on the merged result.
- agents/ui-qa-2026-12-21 (e2779cb1b57ea97faed7f4094175363e7d479b9a): merged as 238af1c24086c2bd26e7ba92608c83c03f3f6995. Approved for this exact tip; two makio-san commits with scoped Conventional subjects and no trailers; touches only src/render/stage.ts, test/environment.test.ts and its report under agents/reports/; clean merge; type check, 304 tests (15 files) and demo build pass on the merged result.
- agents/branch-fixer-2026-12-21-branch-fixer-2026-12-17-lineage-curator-2026-12-16-2 (f11f2e410343589651a4dd9d737ba20742293719): merged as 41f2abbb6a8f2369b9b517ff915003d4f8222d31. Approved for this exact tip; fourteen makio-san commits with scoped Conventional subjects and no trailers; touches only src/data/** (additions plus three in-place edits and inbox moves) and agents/**; clean merge; type check, 304 tests (15 files) and demo build pass on the merged result.
- Skipped (gate 3, diff changes README.md, outside the paths a data branch may touch), both approved for their tips: agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2 (2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff), agents/branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2 (600a09465f782904a16161f24f56fa1748ccacc4).
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged agents/* branch is rejected by its newest review for its current tip.

## 2026-12-27 (release-merger run)

- agents/tech-scout-2026-12-27 (6b5d49c8): merged. Approved for this tip by agents/release-reviewer-2026-12-27; inbox (10 candidates) and report files only; type check, 304 tests and demo build green on the merged result.

## 2026-12-27 (release-merger run 2)

- `agents/blog-writer-2026-12-27` at `6323c75a53a29682c23bf6b6905955debd18b217`: merged as `4bc5f4f2a2915859f60e073389a0f51366e5af0b` (blog writer branch, merged first). Approved for this exact tip by `agents/release-reviewer-2026-12-27-2`; two makio-san commits with scoped Conventional subjects and no trailers; touches only `blog/2026-12-27-proofs-transactions-and-older-learning.md` and `agents/reports/2026-12-27-blog-writer.md`; clean merge; type check, 308 tests (15 files) and demo build pass on the merged result.
- `agents/lineage-curator-2026-11-29` (`789632599dc2a3ee620c4086916d60076634e926`), `agents/lineage-curator-2026-11-29-2` (`af1b57c007460e0001b41a17aa765421bb05e461`), `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`), and `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch is rejected by its newest review for its current tip.

## 2026-12-28 (release-merger)

- `agents/ui-qa-2026-12-28` (`a9a5a9e5f7ab9eec29287e8c9848826980b91967`): merged as `a1805459b89c16bfefc1fe571838c01be1dabc60`. Approved for this exact tip by `agents/release-reviewer-2026-12-28`; one makio-san commit with scoped Conventional subject and no trailers; touches only `agents/reports/2026-12-28-ui-qa.md` (gate 6); clean merge.
- `agents/tech-scout-2026-12-28` (`09bdf3a6edc6870c80d5c03d3abaaddf75c8e1e6`): merged as `8c4b0859305dcbbfbbaa7f59dfc92ff3c9d8892f`. Approved for this exact tip by `agents/release-reviewer-2026-12-28`; two makio-san commits with scoped Conventional subjects and no trailers; touches only `agents/inbox/2026-12-28.md` and `agents/reports/2026-12-28-tech-scout.md` (gate 6); clean merge.
- `agents/lineage-curator-2026-12-28` (`68c57561ee85c38670fa4e6ed542c00022f0ffa8`): merged as `6fd1c47ac98f104b67a71cb96257749cd2911e7b`. Approved for this exact tip by `agents/release-reviewer-2026-12-28`; six makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (additions only) and `agents/**`; clean merge; type check, 308 tests (15 files) and demo build pass on the merged result.
- `agents/lineage-curator-2026-12-28-2` (`7386825bf425a19a337bcac7d583a1152331fe18`): skipped (gate 4, merge conflict in `src/data/creators.ts` and `src/data/wiki.ts`), though approved for its tip.
- `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`), `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`), and `agents/branch-fixer-2026-12-28-branch-fixer-2026-12-21-branch-fixer-2026-12-16-branch-fixer-2026-12-15-branch-fixer-2026-12-13-branch-fixer-2026-12-11-lineage-curator-2026-12-05-2` (`567a015a87640cc9ca4f650768088c9870dd7edd`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch is rejected by its newest review for its current tip.

## 2026-12-29 (release-merger)

- `agents/preview-refresher-2026-12-28` (`8c3116ac3fe22cf29479041ae6a8dfa3c63f497f`): merged as `eb8a4455e88f581df4bd6e0a0892339ad605b4b8`. Approved for this exact tip by `agents/release-reviewer-2026-12-29`; one makio-san commit with scoped Conventional subject and no trailers; touches only `public/og-image.png`, `public/og-image.json`, and the two `og-image.png` lines in `index.html`; clean merge; type check, 308 tests (15 files) and demo build pass on the merged result.
- `agents/tech-scout-2026-12-29` (`da335612b832df796dce90ac58c4bce58c5653e7`): merged as `31eb3a547573c49be77a934fc43ca4741c839ff8`. Approved for this exact tip by `agents/release-reviewer-2026-12-29`; two makio-san commits with scoped Conventional subjects and no trailers; touches only `agents/inbox/2026-12-29.md` and `agents/reports/2026-12-29-tech-scout.md` (gate 6); clean merge; type check, 308 tests (15 files) and demo build pass on the merged result.
- `agents/branch-fixer-2026-12-29-tech-scout-2026-12-28-2` (`9208333f9554fd05ba5d9d93ff11d904fb0f9988`): merged as `3d3f6a17eb58e91f724f0aa49749741d66e25f0f`. Approved for this exact tip by `agents/release-reviewer-2026-12-29`; four makio-san commits with scoped Conventional subjects and no trailers; touches only `agents/inbox/2026-12-28-2.md`, `agents/reports/2026-12-28-2-tech-scout.md`, and `agents/reports/2026-12-29-branch-fixer.md` (gate 6); clean merge; type check, 308 tests (15 files) and demo build pass on the merged result.
- `agents/lineage-curator-2026-12-29` (`82ebc238d0036eb7af3bfd299ee2bce2368c9752`): merged as `0c5e087a73b73e94ed3d909047ca51402c2e901d`. Approved for this exact tip by `agents/release-reviewer-2026-12-29`; two makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (additions only), `agents/inbox/done/2026-12-28.md`, and `agents/reports/2026-12-29-lineage-curator.md`; clean merge; type check, 308 tests (15 files) and demo build pass on the merged result.
- `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`) and `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch is rejected by its newest review for its current tip.

## 2026-12-30 (release-merger)

- `agents/web-reader-2026-12-29` (`a3a776f0a2255de5886732192646796a1a417964`): merged first as a web reader branch, as `5884230bbfb0866bb846c28b896630a8c12fd14e`. Approved for this exact tip by `agents/release-reviewer-2026-12-30`; three makio-san commits with scoped Conventional subjects and no trailers; touches only `blog/2026-12-29-reading-list.md`, `agents/inbox/2026-12-29-web-reader.md`, and `agents/reports/2026-12-29-web-reader.md`; clean merge; type check, 313 tests (15 files) and demo build pass on the merged result.
- `agents/preview-refresher-2026-12-29` (`f973b0af70db7eb83a6dec22304b32bea70b40c5`): merged as `589f734927b0ada10be4640e6c707804cba91892`. Approved for this exact tip by `agents/release-reviewer-2026-12-30`; one makio-san commit with scoped Conventional subject and no trailers; touches only `public/og-image.png`, `public/og-image.json`, `agents/reports/2026-12-29-preview-refresher.md`, and the two `og-image.png` lines in `index.html`; clean merge; type check, 313 tests (15 files) and demo build pass on the merged result.
- `agents/lineage-curator-2026-12-30` (`418b970b184c7e84bea12bb7b1d32481fd4fad6e`): merged as `c2549ae478ab3454112e193c71ab9c9e4ec4d9ec`. Approved for this exact tip by `agents/release-reviewer-2026-12-30`; three makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (additions only) and `agents/**`; clean merge; type check, 313 tests (15 files) and demo build pass on the merged result.
- `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-28-2` (`e90c21c96bef79426901501567225cc90519c09b`) and `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-29-2` (`28b1eae960a17c83874c0dfefda949082caf0f06`): skipped (gate 4, merge conflict in `src/data/creators.ts` and `src/data/wiki.ts` after the merges above), though approved for their tips.
- `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`), `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`), and `agents/branch-fixer-2026-12-30-lineage-curator-2026-12-05-2` (`e5890711c98d77671403d64be51703bdd56f9c50`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch has no approval for its current tip or is rejected by its newest review.

## 2026-12-30 (release-merger run 2)

- `agents/branch-fixer-2026-12-30-web-reader-2026-12-30` (`686d9137083fa6c210f9d079acc11d5f606f7e9b`): merged as `8cc05bde8c3f466854dbc02f2517aeb081522bed`. Approved for this exact tip by `agents/release-reviewer-2026-12-30-2`; eight makio-san commits with scoped Conventional subjects and no trailers; touches only `agents/inbox/2026-12-30-web-reader.md`, `agents/reports/2026-12-30-branch-fixer-2.md`, and `agents/reports/2026-12-30-web-reader.md` (gate 6); clean merge.
- `agents/lineage-curator-2026-12-30-2` (`16acdf3be7f115644ffbb9ca00e77629a5ff8970`): merged as `a31e6c4269ac6e23b8c8e3961649c4b47201e161`. Approved for this exact tip by `agents/release-reviewer-2026-12-30-2`; five makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (additions only) and `agents/**`; clean merge; type check, 313 tests (15 files) and demo build pass on the merged result.
- `agents/lineage-curator-2026-11-29` (`789632599dc2a3ee620c4086916d60076634e926`), `agents/lineage-curator-2026-11-29-2` (`af1b57c007460e0001b41a17aa765421bb05e461`), `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`), and `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch has no approval for its current tip or is rejected by its newest review.

## 2026-12-31 (release-merger)

- `agents/web-reader-2026-12-31` (`24c2b12aedbc8f82ff6b5f93f807401ae1383d96`): merged first as a web reader branch, as `f095b9f50092ae8f223fd6b3bc8491b8aa557281`. Approved for this exact tip by `agents/release-reviewer-2026-12-31`; two makio-san commits with scoped Conventional subjects and no trailers; touches only `blog/2026-12-31-reading-list.md` and `agents/reports/2026-12-31-web-reader.md`; clean merge; type check, 318 tests (15 files) and demo build pass on the merged result.
- `agents/preview-refresher-2026-12-30` (`e96e67a9985967dbd3d4c75dc202c61d95ee4624`): merged as `79401e36e83c84b05a6c74882eb010c1e32c85b9`. Approved for this exact tip by `agents/release-reviewer-2026-12-31`; one makio-san commit with scoped Conventional subject and no trailers; touches only `public/og-image.png`, `public/og-image.json`, and the two `og-image.png` lines in `index.html`; clean merge; type check, 318 tests (15 files) and demo build pass on the merged result.
- `agents/lineage-curator-2026-12-31` (`785529ae88590b10e453e673f07916eeccb9d179`): merged as `94ba8656dd1fd536b321a35bba0c43b8e18de7e4`. Approved for this exact tip by `agents/release-reviewer-2026-12-31`; five makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (additions only) and `agents/**`; clean merge; type check, 318 tests (15 files) and demo build pass on the merged result.
- `agents/branch-fixer-2026-12-31-lineage-curator-2026-12-28-2` (`2c235d51af6595cc3b9ceafb47cc771750134092`) and `agents/branch-fixer-2026-12-31-lineage-curator-2026-12-29-2` (`a4d3a3f5441a1df1d94b0ec3620319581b70ded7`): skipped (gate 4, merge conflict in `src/data/creators.ts` and `src/data/wiki.ts` after `agents/lineage-curator-2026-12-31` landed; aborted), though approved for their tips.
- `agents/lineage-curator-2026-11-29` (`789632599dc2a3ee620c4086916d60076634e926`), `agents/lineage-curator-2026-11-29-2` (`af1b57c007460e0001b41a17aa765421bb05e461`), `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`), `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`), and `agents/branch-fixer-2026-12-31-lineage-curator-2026-12-05-2` (`446949ffdb7513caced3a3205d70b0bca25f4149`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch has no approval for its current tip or is rejected by its newest review.

## 2026-12-31 (release-merger run 2)

- `agents/lineage-curator-2026-12-31-2` (`1cca4909e18a6146ae47a8f4d701495d794e05bd`): merged as `c44a1660b3eec18425fe7c6cd9f76e469c290a05`. Approved for this exact tip by `agents/release-reviewer-2026-12-31-2`; three makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (additions only) and `agents/**`; clean merge; type check, 318 tests (15 files) and demo build pass on the merged result.
- `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`) and `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch has no approval for its current tip or is rejected by its newest review.

## 2027-01-01 (release-merger)

- `agents/web-reader-2027-01-01` (`25da453c2a27e2ba0dbd17d8d4e5976680feed2e`): merged first as a web reader branch, as `3d64e08419353f2124e82f66ca75d2591fbbd399`. Approved for this exact tip by `agents/release-reviewer-2027-01-01`; three makio-san commits with scoped Conventional subjects and no trailers; touches only `blog/2027-01-01-reading-list.md`, `agents/inbox/2027-01-01-web-reader.md`, and `agents/reports/2027-01-01-web-reader.md`; clean merge; type check, 323 tests (15 files) and demo build pass on the merged result.
- `agents/preview-refresher-2026-12-31` (`a888c629e4b0ca72b2c8926c73092c268a806a7f`): merged as `fc428ca621f184caf3c19e6b8a665f9cd6043d2f`. Approved for this exact tip by `agents/release-reviewer-2027-01-01`; one makio-san commit with scoped Conventional subject and no trailers; touches only `public/og-image.png`, `public/og-image.json`, `agents/reports/2026-12-31-preview-refresher.md`, and the two `og-image.png` lines in `index.html`; clean merge; type check, 323 tests (15 files) and demo build pass on the merged result.
- `agents/lineage-curator-2027-01-01` (`8cf6ae723f896f2afe4e3614f0a245197242721d`): merged as `38b25142b681b45992581372775d86f0a752fa0d`. Approved for this exact tip by `agents/release-reviewer-2027-01-01`; four makio-san commits with scoped Conventional subjects and no trailers; touches only `src/data/**` (additions only) and `agents/**`; clean merge; type check, 323 tests (15 files) and demo build pass on the merged result.
- `agents/branch-fixer-2027-01-01-lineage-curator-2026-12-28-2` (`5fa4084ddf5c7f4249b3ebc2b591d081dd1f3d72`) and `agents/branch-fixer-2027-01-01-lineage-curator-2026-12-29-2` (`ead141b71933d3eb49031671f5895ab332e6cafe`): skipped (gate 4, merge conflict in `src/data/creators.ts` and `src/data/wiki.ts` after `agents/lineage-curator-2027-01-01` landed; aborted), though approved for their tips.
- `agents/lineage-curator-2026-11-29` (`789632599dc2a3ee620c4086916d60076634e926`), `agents/lineage-curator-2026-11-29-2` (`af1b57c007460e0001b41a17aa765421bb05e461`), `agents/branch-fixer-2026-12-17-branch-fixer-2026-12-16-branch-fixer-2026-12-14-lineage-curator-2026-12-12-2` (`2783259f4a8e36adf1e0bb6b9830da7dfe48c3ff`), `agents/branch-fixer-2026-12-27-branch-fixer-2026-12-10-lineage-curator-2026-11-29-2` (`e82d2f8004c998ab54364f4237f7b6e7a772a961`), and `agents/branch-fixer-2027-01-01-lineage-curator-2026-12-05-2` (`e172d5b167beb266f2d80e3a1a07bf67b6fd3622`): skipped (gate 3, diff changes `README.md`, outside the paths a data branch may touch), though approved for their tips.
- Not merged: the reports-only reviewer branches, which carry no approval of their own.
- Every other unmerged `agents/*` branch has no approval for its current tip or is rejected by its newest review.
