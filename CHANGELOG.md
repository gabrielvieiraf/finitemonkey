# Changelog

## [0.1.0-next.49](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.48...v0.1.0-next.49) (2026-12-12)

### Features

* grow the concept book from what the person studies ([#471](https://github.com/gabrielvieiraf/finitemonkey/issues/471)) ([fc4804c](https://github.com/gabrielvieiraf/finitemonkey/commit/fc4804c0745c2a87651a5af7facd10b245dd9c2c)), closes [#467](https://github.com/gabrielvieiraf/finitemonkey/issues/467)
* integrate the open pull requests and fix the failing checks ([#488](https://github.com/gabrielvieiraf/finitemonkey/issues/488)) ([cf28f96](https://github.com/gabrielvieiraf/finitemonkey/commit/cf28f96b78b333ba9b16597c11c727d4f2a7480f)), closes [#487](https://github.com/gabrielvieiraf/finitemonkey/issues/487) [#473](https://github.com/gabrielvieiraf/finitemonkey/issues/473) [#483](https://github.com/gabrielvieiraf/finitemonkey/issues/483) [#485](https://github.com/gabrielvieiraf/finitemonkey/issues/485) [#486](https://github.com/gabrielvieiraf/finitemonkey/issues/486) [#473](https://github.com/gabrielvieiraf/finitemonkey/issues/473) [#483](https://github.com/gabrielvieiraf/finitemonkey/issues/483) [#485](https://github.com/gabrielvieiraf/finitemonkey/issues/485) [#486](https://github.com/gabrielvieiraf/finitemonkey/issues/486) [#480](https://github.com/gabrielvieiraf/finitemonkey/issues/480)
* **mod:** panel loop and knowledge lines say what they count ([#470](https://github.com/gabrielvieiraf/finitemonkey/issues/470)) ([3f88ac4](https://github.com/gabrielvieiraf/finitemonkey/commit/3f88ac4195870b40030170b4733305d48781201a)), closes [#469](https://github.com/gabrielvieiraf/finitemonkey/issues/469)

### Bug Fixes

* **gate:** never hold a stop when the gate could not run ([#477](https://github.com/gabrielvieiraf/finitemonkey/issues/477)) ([9622a86](https://github.com/gabrielvieiraf/finitemonkey/commit/9622a86b36a42801b169dc7d7d34369a4851be28))
* **signals:** stop false loops from bare exit codes and old errors ([#475](https://github.com/gabrielvieiraf/finitemonkey/issues/475)) ([dbc7fa6](https://github.com/gabrielvieiraf/finitemonkey/commit/dbc7fa6088ffd0eca6a5a5ef23f4a740188fee55))
* stop false positives in error signals, learnings and the data dir guard ([#472](https://github.com/gabrielvieiraf/finitemonkey/issues/472)) ([e784b95](https://github.com/gabrielvieiraf/finitemonkey/commit/e784b958361177735733ef845b02f4f4e05d3127))


### Evidence

Error rates of the always-on guards, replayed with `npm run evidence` on version 0.1.0-next.49 over the labeled corpus in [bench/corpus](https://github.com/gabrielvieiraf/finitemonkey/tree/v0.1.0-next.49/bench/corpus). A release fails when a guard's false positive rate goes over 15% or its corpus has fewer than 50 cases that should block or 50 that should pass. Every case so far is synthetic, written from the guards' own test lists; cases from real sessions will be counted apart.

| Guard | Should block | Should allow | False positives | False negatives | p95 (ms) |
|---|---|---|---|---|---|
| `secrets` | 59 | 54 | 0/54 (0.0%) | 0/59 (0.0%) | 0.1 |
| `gate` | 52 | 52 | 0/52 (0.0%) | 0/52 (0.0%) | 13.8 |
| `git` | 58 | 62 | 0/62 (0.0%) | 0/58 (0.0%) | 30.3 |
| `rules` | 50 | 55 | 0/55 (0.0%) | 0/50 (0.0%) | 0.5 |
| `remote` | 54 | 54 | 0/54 (0.0%) | 0/54 (0.0%) | 0.1 |

Cost against plain Claude Code on the same tasks: not measured yet.

Guardian scenarios replayed with `npm run bench:guardian` (bench/guardian/results.json): a false positive is an alert on a scenario that needed none, a false negative is silence on one that needed an alert.

| Scenarios | Needed an alert | Needed none | False positives | False negatives | Exact level |
|---|---|---|---|---|---|
| 15 | 11 | 4 | 0/4 (0.0%) | 0/11 (0.0%) | 15/15 |

## [0.1.0-next.48](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.47...v0.1.0-next.48) (2026-11-04)

### Features

* follow the conversation language and show tokens on subscription ([#465](https://github.com/gabrielvieiraf/finitemonkey/issues/465)) ([2376745](https://github.com/gabrielvieiraf/finitemonkey/commit/23767453054ebb59fdd97155a447f8805eec104e)), closes [#460](https://github.com/gabrielvieiraf/finitemonkey/issues/460)

### Performance Improvements

* enable the node compile cache for the cli and hooks ([#435](https://github.com/gabrielvieiraf/finitemonkey/issues/435)) ([d451e0c](https://github.com/gabrielvieiraf/finitemonkey/commit/d451e0cdadc920375791bdd1cc1221a7908c1c78))


### Evidence

Error rates of the always-on guards, replayed with `npm run evidence` on version 0.1.0-next.48 over the labeled corpus in [bench/corpus](https://github.com/gabrielvieiraf/finitemonkey/tree/v0.1.0-next.48/bench/corpus). A release fails when a guard's false positive rate goes over 15% or its corpus has fewer than 50 cases that should block or 50 that should pass. Every case so far is synthetic, written from the guards' own test lists; cases from real sessions will be counted apart.

| Guard | Should block | Should allow | False positives | False negatives | p95 (ms) |
|---|---|---|---|---|---|
| `secrets` | 59 | 54 | 0/54 (0.0%) | 0/59 (0.0%) | 0.2 |
| `gate` | 52 | 52 | 0/52 (0.0%) | 0/52 (0.0%) | 27.7 |
| `git` | 58 | 62 | 0/62 (0.0%) | 0/58 (0.0%) | 62.3 |
| `rules` | 50 | 55 | 0/55 (0.0%) | 0/50 (0.0%) | 0.9 |
| `remote` | 54 | 54 | 0/54 (0.0%) | 0/54 (0.0%) | 0.4 |

Cost against plain Claude Code on the same tasks: not measured yet.

Guardian scenarios replayed with `npm run bench:guardian` (bench/guardian/results.json): a false positive is an alert on a scenario that needed none, a false negative is silence on one that needed an alert.

| Scenarios | Needed an alert | Needed none | False positives | False negatives | Exact level |
|---|---|---|---|---|---|
| 15 | 11 | 4 | 0/4 (0.0%) | 0/11 (0.0%) | 15/15 |

## [0.1.0-next.47](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.46...v0.1.0-next.47) (2026-11-04)

### Features

* bring in the six pull requests for the remaining 0.1.0 issues ([#447](https://github.com/gabrielvieiraf/finitemonkey/issues/447)) ([1e4333b](https://github.com/gabrielvieiraf/finitemonkey/commit/1e4333b947ec690583a58df4ed68aebefa587937)), closes [#441](https://github.com/gabrielvieiraf/finitemonkey/issues/441) [#364](https://github.com/gabrielvieiraf/finitemonkey/issues/364) [#389](https://github.com/gabrielvieiraf/finitemonkey/issues/389) [#250](https://github.com/gabrielvieiraf/finitemonkey/issues/250) [#442](https://github.com/gabrielvieiraf/finitemonkey/issues/442) [#443](https://github.com/gabrielvieiraf/finitemonkey/issues/443) [#381](https://github.com/gabrielvieiraf/finitemonkey/issues/381) [#391](https://github.com/gabrielvieiraf/finitemonkey/issues/391) [#444](https://github.com/gabrielvieiraf/finitemonkey/issues/444) [#368](https://github.com/gabrielvieiraf/finitemonkey/issues/368) [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#375](https://github.com/gabrielvieiraf/finitemonkey/issues/375) [#377](https://github.com/gabrielvieiraf/finitemonkey/issues/377) [#382](https://github.com/gabrielvieiraf/finitemonkey/issues/382) [#445](https://github.com/gabrielvieiraf/finitemonkey/issues/445) [#378](https://github.com/gabrielvieiraf/finitemonkey/issues/378) [#373](https://github.com/gabrielvieiraf/finitemonkey/issues/373) [#371](https://github.com/gabrielvieiraf/finitemonkey/issues/371) [#386](https://github.com/gabrielvieiraf/finitemonkey/issues/386) [#446](https://github.com/gabrielvieiraf/finitemonkey/issues/446) [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#376](https://github.com/gabrielvieiraf/finitemonkey/issues/376) [#393](https://github.com/gabrielvieiraf/finitemonkey/issues/393) [#446](https://github.com/gabrielvieiraf/finitemonkey/issues/446) [#444](https://github.com/gabrielvieiraf/finitemonkey/issues/444) [#364](https://github.com/gabrielvieiraf/finitemonkey/issues/364) [#368](https://github.com/gabrielvieiraf/finitemonkey/issues/368) [#371](https://github.com/gabrielvieiraf/finitemonkey/issues/371) [#373](https://github.com/gabrielvieiraf/finitemonkey/issues/373) [#376](https://github.com/gabrielvieiraf/finitemonkey/issues/376) [#377](https://github.com/gabrielvieiraf/finitemonkey/issues/377) [#381](https://github.com/gabrielvieiraf/finitemonkey/issues/381) [#382](https://github.com/gabrielvieiraf/finitemonkey/issues/382) [#389](https://github.com/gabrielvieiraf/finitemonkey/issues/389) [#391](https://github.com/gabrielvieiraf/finitemonkey/issues/391) [#393](https://github.com/gabrielvieiraf/finitemonkey/issues/393) [#250](https://github.com/gabrielvieiraf/finitemonkey/issues/250) [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#375](https://github.com/gabrielvieiraf/finitemonkey/issues/375)
* **guardian:** java imports in reuse, monthly cost per fact from the cost model ([#449](https://github.com/gabrielvieiraf/finitemonkey/issues/449)) ([1196efa](https://github.com/gabrielvieiraf/finitemonkey/commit/1196efac582bb10feaaa3aab362140f88e6e1def)), closes [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#432](https://github.com/gabrielvieiraf/finitemonkey/issues/432) [#447](https://github.com/gabrielvieiraf/finitemonkey/issues/447) [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#375](https://github.com/gabrielvieiraf/finitemonkey/issues/375) [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#375](https://github.com/gabrielvieiraf/finitemonkey/issues/375) [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#375](https://github.com/gabrielvieiraf/finitemonkey/issues/375)
* **site:** animate essay figures, justify the text and add an animated logo ([#456](https://github.com/gabrielvieiraf/finitemonkey/issues/456)) ([fe0f69e](https://github.com/gabrielvieiraf/finitemonkey/commit/fe0f69e69bed81f2902f2f834ee1bd410098dc8a)), closes [#454](https://github.com/gabrielvieiraf/finitemonkey/issues/454)
* **site:** publish both essays as article pages in en, pt-BR and es ([#452](https://github.com/gabrielvieiraf/finitemonkey/issues/452)) ([90db233](https://github.com/gabrielvieiraf/finitemonkey/commit/90db2339d6ae00e79b34fcd0e617655d664216f2))

### Bug Fixes

* **gate:** do not hold a stop the gate cannot check when the session changed nothing ([#458](https://github.com/gabrielvieiraf/finitemonkey/issues/458)) ([14464f6](https://github.com/gabrielvieiraf/finitemonkey/commit/14464f6965f927a05602276f4bb3971a72da417e)), closes [#455](https://github.com/gabrielvieiraf/finitemonkey/issues/455) [#455](https://github.com/gabrielvieiraf/finitemonkey/issues/455)
* **hooks:** bound git by the hook deadline and let repair calls through ([#455](https://github.com/gabrielvieiraf/finitemonkey/issues/455)) ([7fee412](https://github.com/gabrielvieiraf/finitemonkey/commit/7fee412340ee7251c61ee61347571c759da18d1d))
* **look:** key the installed browser fixture by its absolute path on Windows ([#448](https://github.com/gabrielvieiraf/finitemonkey/issues/448)) ([e689e42](https://github.com/gabrielvieiraf/finitemonkey/commit/e689e4275eeebbf18e08473daf3437edd980ba51))
* **trajectory:** draw terminal bands as straight fixed strata like the site chart ([#451](https://github.com/gabrielvieiraf/finitemonkey/issues/451)) ([aba42e0](https://github.com/gabrielvieiraf/finitemonkey/commit/aba42e0778a4494c05bed91e202277156fe916c4))


### Evidence

Error rates of the always-on guards, replayed with `npm run evidence` on version 0.1.0-next.47 over the labeled corpus in [bench/corpus](https://github.com/gabrielvieiraf/finitemonkey/tree/v0.1.0-next.47/bench/corpus). A release fails when a guard's false positive rate goes over 15% or its corpus has fewer than 50 cases that should block or 50 that should pass. Every case so far is synthetic, written from the guards' own test lists; cases from real sessions will be counted apart.

| Guard | Should block | Should allow | False positives | False negatives | p95 (ms) |
|---|---|---|---|---|---|
| `secrets` | 59 | 54 | 0/54 (0.0%) | 0/59 (0.0%) | 0.2 |
| `gate` | 52 | 52 | 0/52 (0.0%) | 0/52 (0.0%) | 26.0 |
| `git` | 58 | 62 | 0/62 (0.0%) | 0/58 (0.0%) | 54.7 |
| `rules` | 50 | 55 | 0/55 (0.0%) | 0/50 (0.0%) | 1.4 |
| `remote` | 54 | 54 | 0/54 (0.0%) | 0/54 (0.0%) | 0.3 |

Cost against plain Claude Code on the same tasks: not measured yet.

Guardian scenarios replayed with `npm run bench:guardian` (bench/guardian/results.json): a false positive is an alert on a scenario that needed none, a false negative is silence on one that needed an alert.

| Scenarios | Needed an alert | Needed none | False positives | False negatives | Exact level |
|---|---|---|---|---|---|
| 15 | 11 | 4 | 0/4 (0.0%) | 0/11 (0.0%) | 15/15 |

## [0.1.0-next.46](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.45...v0.1.0-next.46) (2026-11-03)

### Features

* **gate:** check that quotes cited to a repository file are in that file ([#438](https://github.com/gabrielvieiraf/finitemonkey/issues/438)) ([7330e3b](https://github.com/gabrielvieiraf/finitemonkey/commit/7330e3b05ac14972869ae18c65ba58d9619259fd))
* **trajectory:** draw the terminal chart from the first week with evidence, one column per week ([#439](https://github.com/gabrielvieiraf/finitemonkey/issues/439)) ([5b4f6ff](https://github.com/gabrielvieiraf/finitemonkey/commit/5b4f6ff42da1a9b7fb862a0dfbec3f5bb1308d20))

## [0.1.0-next.45](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.44...v0.1.0-next.45) (2026-11-02)

### Features

* bring in the 27 reviewed pull requests for issues 250 to 394 ([#432](https://github.com/gabrielvieiraf/finitemonkey/issues/432)) ([1f22512](https://github.com/gabrielvieiraf/finitemonkey/commit/1f22512827e84778f656c1c9c5da64ab173fdbda)), closes [#405](https://github.com/gabrielvieiraf/finitemonkey/issues/405) [#406](https://github.com/gabrielvieiraf/finitemonkey/issues/406) [#407](https://github.com/gabrielvieiraf/finitemonkey/issues/407) [#408](https://github.com/gabrielvieiraf/finitemonkey/issues/408) [#409](https://github.com/gabrielvieiraf/finitemonkey/issues/409) [#410](https://github.com/gabrielvieiraf/finitemonkey/issues/410) [#411](https://github.com/gabrielvieiraf/finitemonkey/issues/411) [#412](https://github.com/gabrielvieiraf/finitemonkey/issues/412) [#413](https://github.com/gabrielvieiraf/finitemonkey/issues/413) [#414](https://github.com/gabrielvieiraf/finitemonkey/issues/414) [#415](https://github.com/gabrielvieiraf/finitemonkey/issues/415) [#416](https://github.com/gabrielvieiraf/finitemonkey/issues/416) [#417](https://github.com/gabrielvieiraf/finitemonkey/issues/417) [#418](https://github.com/gabrielvieiraf/finitemonkey/issues/418) [#419](https://github.com/gabrielvieiraf/finitemonkey/issues/419) [#420](https://github.com/gabrielvieiraf/finitemonkey/issues/420) [#421](https://github.com/gabrielvieiraf/finitemonkey/issues/421) [#422](https://github.com/gabrielvieiraf/finitemonkey/issues/422) [#423](https://github.com/gabrielvieiraf/finitemonkey/issues/423) [#424](https://github.com/gabrielvieiraf/finitemonkey/issues/424) [#425](https://github.com/gabrielvieiraf/finitemonkey/issues/425) [#426](https://github.com/gabrielvieiraf/finitemonkey/issues/426) [#427](https://github.com/gabrielvieiraf/finitemonkey/issues/427) [#428](https://github.com/gabrielvieiraf/finitemonkey/issues/428) [#429](https://github.com/gabrielvieiraf/finitemonkey/issues/429) [#430](https://github.com/gabrielvieiraf/finitemonkey/issues/430) [#431](https://github.com/gabrielvieiraf/finitemonkey/issues/431) [#411](https://github.com/gabrielvieiraf/finitemonkey/issues/411) [#412](https://github.com/gabrielvieiraf/finitemonkey/issues/412) [#423](https://github.com/gabrielvieiraf/finitemonkey/issues/423) [#412](https://github.com/gabrielvieiraf/finitemonkey/issues/412) [#410](https://github.com/gabrielvieiraf/finitemonkey/issues/410) [#414](https://github.com/gabrielvieiraf/finitemonkey/issues/414) [#380](https://github.com/gabrielvieiraf/finitemonkey/issues/380) [#383](https://github.com/gabrielvieiraf/finitemonkey/issues/383) [#387](https://github.com/gabrielvieiraf/finitemonkey/issues/387) [#250](https://github.com/gabrielvieiraf/finitemonkey/issues/250) [#251](https://github.com/gabrielvieiraf/finitemonkey/issues/251) [#361](https://github.com/gabrielvieiraf/finitemonkey/issues/361) [#364](https://github.com/gabrielvieiraf/finitemonkey/issues/364) [#368](https://github.com/gabrielvieiraf/finitemonkey/issues/368) [#372](https://github.com/gabrielvieiraf/finitemonkey/issues/372) [#373](https://github.com/gabrielvieiraf/finitemonkey/issues/373) [#376](https://github.com/gabrielvieiraf/finitemonkey/issues/376) [#377](https://github.com/gabrielvieiraf/finitemonkey/issues/377) [#378](https://github.com/gabrielvieiraf/finitemonkey/issues/378) [#379](https://github.com/gabrielvieiraf/finitemonkey/issues/379) [#381](https://github.com/gabrielvieiraf/finitemonkey/issues/381) [#382](https://github.com/gabrielvieiraf/finitemonkey/issues/382) [#384](https://github.com/gabrielvieiraf/finitemonkey/issues/384) [#385](https://github.com/gabrielvieiraf/finitemonkey/issues/385) [#386](https://github.com/gabrielvieiraf/finitemonkey/issues/386) [#388](https://github.com/gabrielvieiraf/finitemonkey/issues/388) [#389](https://github.com/gabrielvieiraf/finitemonkey/issues/389) [#390](https://github.com/gabrielvieiraf/finitemonkey/issues/390) [#391](https://github.com/gabrielvieiraf/finitemonkey/issues/391) [#392](https://github.com/gabrielvieiraf/finitemonkey/issues/392) [#393](https://github.com/gabrielvieiraf/finitemonkey/issues/393) [#394](https://github.com/gabrielvieiraf/finitemonkey/issues/394)

## [0.1.0-next.44](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.43...v0.1.0-next.44) (2026-11-02)

### Features

* **signals:** log scope additions, split verification cost, add drift indicators ([#404](https://github.com/gabrielvieiraf/finitemonkey/issues/404)) ([0c27416](https://github.com/gabrielvieiraf/finitemonkey/commit/0c2741622b46fa60e632a6cb7b2d33bc8a9f5412)), closes [#374](https://github.com/gabrielvieiraf/finitemonkey/issues/374) [#369](https://github.com/gabrielvieiraf/finitemonkey/issues/369)

## [0.1.0-next.43](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.42...v0.1.0-next.43) (2026-11-02)

### Features

* ask before outward actions after untrusted reads and pin mcp tool descriptions ([#402](https://github.com/gabrielvieiraf/finitemonkey/issues/402)) ([5b8ade1](https://github.com/gabrielvieiraf/finitemonkey/commit/5b8ade124a8c4ba385c7fd6613ca8dbe0a7b8cc4)), closes [#371](https://github.com/gabrielvieiraf/finitemonkey/issues/371)
* **gate:** finish the stage 3.5 gate guarantees ([#400](https://github.com/gabrielvieiraf/finitemonkey/issues/400)) ([f3016e3](https://github.com/gabrielvieiraf/finitemonkey/commit/f3016e3bf9b4b6a1f024bd45a4de37a908101b1e)), closes [#369](https://github.com/gabrielvieiraf/finitemonkey/issues/369) [#369](https://github.com/gabrielvieiraf/finitemonkey/issues/369)
* **guardian:** negative tests for behavior premises, Go and Java reuse, context asked once, sessions for stalled ([#403](https://github.com/gabrielvieiraf/finitemonkey/issues/403)) ([c64d3b1](https://github.com/gabrielvieiraf/finitemonkey/commit/c64d3b1fcb5e2ebf8de90188333152e2014c653e)), closes [#368](https://github.com/gabrielvieiraf/finitemonkey/issues/368) [#58](https://github.com/gabrielvieiraf/finitemonkey/issues/58)
* **provenance:** see writes made through bash, attribute per hunk and check the pr block in ci ([#401](https://github.com/gabrielvieiraf/finitemonkey/issues/401)) ([c0664d9](https://github.com/gabrielvieiraf/finitemonkey/commit/c0664d9db11980e96a6e6dae7f1c3fff560e286a)), closes [#370](https://github.com/gabrielvieiraf/finitemonkey/issues/370)

### Bug Fixes

* **gate:** let verified work stop uncommitted and let a session fix its own tests ([#399](https://github.com/gabrielvieiraf/finitemonkey/issues/399)) ([e775402](https://github.com/gabrielvieiraf/finitemonkey/commit/e775402730ec0fe39d981fd78845eaa0aa6d1a34)), closes [#371](https://github.com/gabrielvieiraf/finitemonkey/issues/371) [#366](https://github.com/gabrielvieiraf/finitemonkey/issues/366)

## [0.1.0-next.42](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.41...v0.1.0-next.42) (2026-11-01)

### Features

* **mod:** draw the trajectory with sub-bands like the trajectory view ([#367](https://github.com/gabrielvieiraf/finitemonkey/issues/367)) ([07fec38](https://github.com/gabrielvieiraf/finitemonkey/commit/07fec385d15f459cd77a52059f350757ed497228))

### Bug Fixes

* **gate:** hold a passing tests check when an existing test was changed ([#398](https://github.com/gabrielvieiraf/finitemonkey/issues/398)) ([3ea9e23](https://github.com/gabrielvieiraf/finitemonkey/commit/3ea9e236571151095ad254611bd0db540a2df19b)), closes [#395](https://github.com/gabrielvieiraf/finitemonkey/issues/395)

## [0.1.0-next.41](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.40...v0.1.0-next.41) (2026-10-30)

### Features

* stage 3, generators ([#257](https://github.com/gabrielvieiraf/finitemonkey/issues/257)) ([71d9eea](https://github.com/gabrielvieiraf/finitemonkey/commit/71d9eea2c07ffd8478afef2945cf58e451432132)), closes [#100](https://github.com/gabrielvieiraf/finitemonkey/issues/100) [#101](https://github.com/gabrielvieiraf/finitemonkey/issues/101) [#103](https://github.com/gabrielvieiraf/finitemonkey/issues/103) [#114](https://github.com/gabrielvieiraf/finitemonkey/issues/114) [#115](https://github.com/gabrielvieiraf/finitemonkey/issues/115) [#116](https://github.com/gabrielvieiraf/finitemonkey/issues/116) [#108](https://github.com/gabrielvieiraf/finitemonkey/issues/108) [#110](https://github.com/gabrielvieiraf/finitemonkey/issues/110) [#111](https://github.com/gabrielvieiraf/finitemonkey/issues/111) [#113](https://github.com/gabrielvieiraf/finitemonkey/issues/113) [#112](https://github.com/gabrielvieiraf/finitemonkey/issues/112) [#117](https://github.com/gabrielvieiraf/finitemonkey/issues/117) [#118](https://github.com/gabrielvieiraf/finitemonkey/issues/118) [#107](https://github.com/gabrielvieiraf/finitemonkey/issues/107) [#106](https://github.com/gabrielvieiraf/finitemonkey/issues/106) [#123](https://github.com/gabrielvieiraf/finitemonkey/issues/123) [#119](https://github.com/gabrielvieiraf/finitemonkey/issues/119) [#122](https://github.com/gabrielvieiraf/finitemonkey/issues/122) [#104](https://github.com/gabrielvieiraf/finitemonkey/issues/104) [#109](https://github.com/gabrielvieiraf/finitemonkey/issues/109) [#105](https://github.com/gabrielvieiraf/finitemonkey/issues/105) [#124](https://github.com/gabrielvieiraf/finitemonkey/issues/124) [#100](https://github.com/gabrielvieiraf/finitemonkey/issues/100) [#101](https://github.com/gabrielvieiraf/finitemonkey/issues/101) [#103](https://github.com/gabrielvieiraf/finitemonkey/issues/103) [#104](https://github.com/gabrielvieiraf/finitemonkey/issues/104) [#105](https://github.com/gabrielvieiraf/finitemonkey/issues/105) [#107](https://github.com/gabrielvieiraf/finitemonkey/issues/107) [#108](https://github.com/gabrielvieiraf/finitemonkey/issues/108) [#109](https://github.com/gabrielvieiraf/finitemonkey/issues/109) [#110](https://github.com/gabrielvieiraf/finitemonkey/issues/110) [#111](https://github.com/gabrielvieiraf/finitemonkey/issues/111) [#112](https://github.com/gabrielvieiraf/finitemonkey/issues/112) [#113](https://github.com/gabrielvieiraf/finitemonkey/issues/113) [#114](https://github.com/gabrielvieiraf/finitemonkey/issues/114) [#115](https://github.com/gabrielvieiraf/finitemonkey/issues/115) [#116](https://github.com/gabrielvieiraf/finitemonkey/issues/116) [#118](https://github.com/gabrielvieiraf/finitemonkey/issues/118) [#119](https://github.com/gabrielvieiraf/finitemonkey/issues/119) [#122](https://github.com/gabrielvieiraf/finitemonkey/issues/122) [#123](https://github.com/gabrielvieiraf/finitemonkey/issues/123) [#124](https://github.com/gabrielvieiraf/finitemonkey/issues/124)
* stages 3.5 to 6, from guarantees that hold to unattended runs ([#356](https://github.com/gabrielvieiraf/finitemonkey/issues/356)) ([f3a22d3](https://github.com/gabrielvieiraf/finitemonkey/commit/f3a22d312025ea547bcb490da4278dcbac76d09c)), closes [#258](https://github.com/gabrielvieiraf/finitemonkey/issues/258) [#259](https://github.com/gabrielvieiraf/finitemonkey/issues/259) [#260](https://github.com/gabrielvieiraf/finitemonkey/issues/260) [#261](https://github.com/gabrielvieiraf/finitemonkey/issues/261) [#262](https://github.com/gabrielvieiraf/finitemonkey/issues/262) [#263](https://github.com/gabrielvieiraf/finitemonkey/issues/263) [#264](https://github.com/gabrielvieiraf/finitemonkey/issues/264) [#265](https://github.com/gabrielvieiraf/finitemonkey/issues/265) [#266](https://github.com/gabrielvieiraf/finitemonkey/issues/266) [#267](https://github.com/gabrielvieiraf/finitemonkey/issues/267) [#268](https://github.com/gabrielvieiraf/finitemonkey/issues/268) [#269](https://github.com/gabrielvieiraf/finitemonkey/issues/269) [#270](https://github.com/gabrielvieiraf/finitemonkey/issues/270) [#271](https://github.com/gabrielvieiraf/finitemonkey/issues/271) [#272](https://github.com/gabrielvieiraf/finitemonkey/issues/272) [#273](https://github.com/gabrielvieiraf/finitemonkey/issues/273) [#290](https://github.com/gabrielvieiraf/finitemonkey/issues/290) [#291](https://github.com/gabrielvieiraf/finitemonkey/issues/291) [#292](https://github.com/gabrielvieiraf/finitemonkey/issues/292) [#293](https://github.com/gabrielvieiraf/finitemonkey/issues/293) [#294](https://github.com/gabrielvieiraf/finitemonkey/issues/294) [#295](https://github.com/gabrielvieiraf/finitemonkey/issues/295) [#296](https://github.com/gabrielvieiraf/finitemonkey/issues/296) [#297](https://github.com/gabrielvieiraf/finitemonkey/issues/297) [#298](https://github.com/gabrielvieiraf/finitemonkey/issues/298) [#299](https://github.com/gabrielvieiraf/finitemonkey/issues/299) [#300](https://github.com/gabrielvieiraf/finitemonkey/issues/300) [#301](https://github.com/gabrielvieiraf/finitemonkey/issues/301) [#302](https://github.com/gabrielvieiraf/finitemonkey/issues/302) [#304](https://github.com/gabrielvieiraf/finitemonkey/issues/304) [#305](https://github.com/gabrielvieiraf/finitemonkey/issues/305) [#306](https://github.com/gabrielvieiraf/finitemonkey/issues/306) [#307](https://github.com/gabrielvieiraf/finitemonkey/issues/307) [#308](https://github.com/gabrielvieiraf/finitemonkey/issues/308) [#309](https://github.com/gabrielvieiraf/finitemonkey/issues/309) [#310](https://github.com/gabrielvieiraf/finitemonkey/issues/310) [#311](https://github.com/gabrielvieiraf/finitemonkey/issues/311) [#312](https://github.com/gabrielvieiraf/finitemonkey/issues/312) [#313](https://github.com/gabrielvieiraf/finitemonkey/issues/313) [#314](https://github.com/gabrielvieiraf/finitemonkey/issues/314) [#315](https://github.com/gabrielvieiraf/finitemonkey/issues/315) [#316](https://github.com/gabrielvieiraf/finitemonkey/issues/316) [#317](https://github.com/gabrielvieiraf/finitemonkey/issues/317) [#318](https://github.com/gabrielvieiraf/finitemonkey/issues/318) [#319](https://github.com/gabrielvieiraf/finitemonkey/issues/319) [#320](https://github.com/gabrielvieiraf/finitemonkey/issues/320) [#321](https://github.com/gabrielvieiraf/finitemonkey/issues/321) [#322](https://github.com/gabrielvieiraf/finitemonkey/issues/322) [#323](https://github.com/gabrielvieiraf/finitemonkey/issues/323) [#324](https://github.com/gabrielvieiraf/finitemonkey/issues/324) [#325](https://github.com/gabrielvieiraf/finitemonkey/issues/325) [#326](https://github.com/gabrielvieiraf/finitemonkey/issues/326) [#327](https://github.com/gabrielvieiraf/finitemonkey/issues/327) [#354](https://github.com/gabrielvieiraf/finitemonkey/issues/354) [#328](https://github.com/gabrielvieiraf/finitemonkey/issues/328) [#329](https://github.com/gabrielvieiraf/finitemonkey/issues/329) [#330](https://github.com/gabrielvieiraf/finitemonkey/issues/330) [#331](https://github.com/gabrielvieiraf/finitemonkey/issues/331) [#332](https://github.com/gabrielvieiraf/finitemonkey/issues/332) [#333](https://github.com/gabrielvieiraf/finitemonkey/issues/333) [#334](https://github.com/gabrielvieiraf/finitemonkey/issues/334) [#335](https://github.com/gabrielvieiraf/finitemonkey/issues/335) [#336](https://github.com/gabrielvieiraf/finitemonkey/issues/336) [#337](https://github.com/gabrielvieiraf/finitemonkey/issues/337) [#338](https://github.com/gabrielvieiraf/finitemonkey/issues/338) [#339](https://github.com/gabrielvieiraf/finitemonkey/issues/339) [#340](https://github.com/gabrielvieiraf/finitemonkey/issues/340) [#341](https://github.com/gabrielvieiraf/finitemonkey/issues/341) [#342](https://github.com/gabrielvieiraf/finitemonkey/issues/342) [#125](https://github.com/gabrielvieiraf/finitemonkey/issues/125) [#126](https://github.com/gabrielvieiraf/finitemonkey/issues/126) [#127](https://github.com/gabrielvieiraf/finitemonkey/issues/127) [#245](https://github.com/gabrielvieiraf/finitemonkey/issues/245) [#247](https://github.com/gabrielvieiraf/finitemonkey/issues/247) [#274](https://github.com/gabrielvieiraf/finitemonkey/issues/274) [#275](https://github.com/gabrielvieiraf/finitemonkey/issues/275) [#276](https://github.com/gabrielvieiraf/finitemonkey/issues/276) [#277](https://github.com/gabrielvieiraf/finitemonkey/issues/277) [#278](https://github.com/gabrielvieiraf/finitemonkey/issues/278) [#279](https://github.com/gabrielvieiraf/finitemonkey/issues/279) [#280](https://github.com/gabrielvieiraf/finitemonkey/issues/280) [#281](https://github.com/gabrielvieiraf/finitemonkey/issues/281) [#282](https://github.com/gabrielvieiraf/finitemonkey/issues/282) [#283](https://github.com/gabrielvieiraf/finitemonkey/issues/283) [#284](https://github.com/gabrielvieiraf/finitemonkey/issues/284) [#285](https://github.com/gabrielvieiraf/finitemonkey/issues/285) [#286](https://github.com/gabrielvieiraf/finitemonkey/issues/286) [#303](https://github.com/gabrielvieiraf/finitemonkey/issues/303) [#343](https://github.com/gabrielvieiraf/finitemonkey/issues/343) [#344](https://github.com/gabrielvieiraf/finitemonkey/issues/344) [#346](https://github.com/gabrielvieiraf/finitemonkey/issues/346) [#347](https://github.com/gabrielvieiraf/finitemonkey/issues/347) [#348](https://github.com/gabrielvieiraf/finitemonkey/issues/348) [#349](https://github.com/gabrielvieiraf/finitemonkey/issues/349) [#350](https://github.com/gabrielvieiraf/finitemonkey/issues/350) [#351](https://github.com/gabrielvieiraf/finitemonkey/issues/351) [#352](https://github.com/gabrielvieiraf/finitemonkey/issues/352) [#353](https://github.com/gabrielvieiraf/finitemonkey/issues/353) [#287](https://github.com/gabrielvieiraf/finitemonkey/issues/287) [#288](https://github.com/gabrielvieiraf/finitemonkey/issues/288) [#125](https://github.com/gabrielvieiraf/finitemonkey/issues/125) [#126](https://github.com/gabrielvieiraf/finitemonkey/issues/126) [#127](https://github.com/gabrielvieiraf/finitemonkey/issues/127) [#245](https://github.com/gabrielvieiraf/finitemonkey/issues/245) [#247](https://github.com/gabrielvieiraf/finitemonkey/issues/247) [#258](https://github.com/gabrielvieiraf/finitemonkey/issues/258) [#259](https://github.com/gabrielvieiraf/finitemonkey/issues/259) [#260](https://github.com/gabrielvieiraf/finitemonkey/issues/260) [#261](https://github.com/gabrielvieiraf/finitemonkey/issues/261) [#262](https://github.com/gabrielvieiraf/finitemonkey/issues/262) [#263](https://github.com/gabrielvieiraf/finitemonkey/issues/263) [#264](https://github.com/gabrielvieiraf/finitemonkey/issues/264) [#265](https://github.com/gabrielvieiraf/finitemonkey/issues/265) [#266](https://github.com/gabrielvieiraf/finitemonkey/issues/266) [#267](https://github.com/gabrielvieiraf/finitemonkey/issues/267) [#268](https://github.com/gabrielvieiraf/finitemonkey/issues/268) [#269](https://github.com/gabrielvieiraf/finitemonkey/issues/269) [#270](https://github.com/gabrielvieiraf/finitemonkey/issues/270) [#271](https://github.com/gabrielvieiraf/finitemonkey/issues/271) [#272](https://github.com/gabrielvieiraf/finitemonkey/issues/272) [#273](https://github.com/gabrielvieiraf/finitemonkey/issues/273) [#274](https://github.com/gabrielvieiraf/finitemonkey/issues/274) [#275](https://github.com/gabrielvieiraf/finitemonkey/issues/275) [#276](https://github.com/gabrielvieiraf/finitemonkey/issues/276) [#277](https://github.com/gabrielvieiraf/finitemonkey/issues/277) [#278](https://github.com/gabrielvieiraf/finitemonkey/issues/278) [#279](https://github.com/gabrielvieiraf/finitemonkey/issues/279) [#280](https://github.com/gabrielvieiraf/finitemonkey/issues/280) [#281](https://github.com/gabrielvieiraf/finitemonkey/issues/281) [#282](https://github.com/gabrielvieiraf/finitemonkey/issues/282) [#283](https://github.com/gabrielvieiraf/finitemonkey/issues/283) [#284](https://github.com/gabrielvieiraf/finitemonkey/issues/284) [#285](https://github.com/gabrielvieiraf/finitemonkey/issues/285) [#286](https://github.com/gabrielvieiraf/finitemonkey/issues/286) [#287](https://github.com/gabrielvieiraf/finitemonkey/issues/287) [#288](https://github.com/gabrielvieiraf/finitemonkey/issues/288) [#289](https://github.com/gabrielvieiraf/finitemonkey/issues/289) [#290](https://github.com/gabrielvieiraf/finitemonkey/issues/290) [#291](https://github.com/gabrielvieiraf/finitemonkey/issues/291) [#292](https://github.com/gabrielvieiraf/finitemonkey/issues/292) [#293](https://github.com/gabrielvieiraf/finitemonkey/issues/293) [#294](https://github.com/gabrielvieiraf/finitemonkey/issues/294) [#295](https://github.com/gabrielvieiraf/finitemonkey/issues/295) [#296](https://github.com/gabrielvieiraf/finitemonkey/issues/296) [#297](https://github.com/gabrielvieiraf/finitemonkey/issues/297) [#298](https://github.com/gabrielvieiraf/finitemonkey/issues/298) [#299](https://github.com/gabrielvieiraf/finitemonkey/issues/299) [#300](https://github.com/gabrielvieiraf/finitemonkey/issues/300) [#301](https://github.com/gabrielvieiraf/finitemonkey/issues/301) [#302](https://github.com/gabrielvieiraf/finitemonkey/issues/302) [#303](https://github.com/gabrielvieiraf/finitemonkey/issues/303) [#304](https://github.com/gabrielvieiraf/finitemonkey/issues/304) [#305](https://github.com/gabrielvieiraf/finitemonkey/issues/305) [#306](https://github.com/gabrielvieiraf/finitemonkey/issues/306) [#307](https://github.com/gabrielvieiraf/finitemonkey/issues/307) [#308](https://github.com/gabrielvieiraf/finitemonkey/issues/308) [#309](https://github.com/gabrielvieiraf/finitemonkey/issues/309) [#310](https://github.com/gabrielvieiraf/finitemonkey/issues/310) [#311](https://github.com/gabrielvieiraf/finitemonkey/issues/311) [#312](https://github.com/gabrielvieiraf/finitemonkey/issues/312) [#313](https://github.com/gabrielvieiraf/finitemonkey/issues/313) [#314](https://github.com/gabrielvieiraf/finitemonkey/issues/314) [#315](https://github.com/gabrielvieiraf/finitemonkey/issues/315) [#316](https://github.com/gabrielvieiraf/finitemonkey/issues/316) [#317](https://github.com/gabrielvieiraf/finitemonkey/issues/317) [#318](https://github.com/gabrielvieiraf/finitemonkey/issues/318) [#319](https://github.com/gabrielvieiraf/finitemonkey/issues/319) [#320](https://github.com/gabrielvieiraf/finitemonkey/issues/320) [#321](https://github.com/gabrielvieiraf/finitemonkey/issues/321) [#322](https://github.com/gabrielvieiraf/finitemonkey/issues/322) [#323](https://github.com/gabrielvieiraf/finitemonkey/issues/323) [#324](https://github.com/gabrielvieiraf/finitemonkey/issues/324) [#325](https://github.com/gabrielvieiraf/finitemonkey/issues/325) [#326](https://github.com/gabrielvieiraf/finitemonkey/issues/326) [#327](https://github.com/gabrielvieiraf/finitemonkey/issues/327) [#328](https://github.com/gabrielvieiraf/finitemonkey/issues/328) [#329](https://github.com/gabrielvieiraf/finitemonkey/issues/329) [#330](https://github.com/gabrielvieiraf/finitemonkey/issues/330) [#331](https://github.com/gabrielvieiraf/finitemonkey/issues/331) [#332](https://github.com/gabrielvieiraf/finitemonkey/issues/332) [#333](https://github.com/gabrielvieiraf/finitemonkey/issues/333) [#334](https://github.com/gabrielvieiraf/finitemonkey/issues/334) [#335](https://github.com/gabrielvieiraf/finitemonkey/issues/335) [#336](https://github.com/gabrielvieiraf/finitemonkey/issues/336) [#337](https://github.com/gabrielvieiraf/finitemonkey/issues/337) [#338](https://github.com/gabrielvieiraf/finitemonkey/issues/338) [#339](https://github.com/gabrielvieiraf/finitemonkey/issues/339) [#340](https://github.com/gabrielvieiraf/finitemonkey/issues/340) [#341](https://github.com/gabrielvieiraf/finitemonkey/issues/341) [#342](https://github.com/gabrielvieiraf/finitemonkey/issues/342) [#354](https://github.com/gabrielvieiraf/finitemonkey/issues/354) [#343](https://github.com/gabrielvieiraf/finitemonkey/issues/343) [#344](https://github.com/gabrielvieiraf/finitemonkey/issues/344) [#345](https://github.com/gabrielvieiraf/finitemonkey/issues/345) [#346](https://github.com/gabrielvieiraf/finitemonkey/issues/346) [#347](https://github.com/gabrielvieiraf/finitemonkey/issues/347) [#348](https://github.com/gabrielvieiraf/finitemonkey/issues/348) [#349](https://github.com/gabrielvieiraf/finitemonkey/issues/349) [#350](https://github.com/gabrielvieiraf/finitemonkey/issues/350) [#352](https://github.com/gabrielvieiraf/finitemonkey/issues/352) [#351](https://github.com/gabrielvieiraf/finitemonkey/issues/351) [#353](https://github.com/gabrielvieiraf/finitemonkey/issues/353) [#262](https://github.com/gabrielvieiraf/finitemonkey/issues/262) [#258](https://github.com/gabrielvieiraf/finitemonkey/issues/258) [#264](https://github.com/gabrielvieiraf/finitemonkey/issues/264) [#263](https://github.com/gabrielvieiraf/finitemonkey/issues/263) [#260](https://github.com/gabrielvieiraf/finitemonkey/issues/260) [#272](https://github.com/gabrielvieiraf/finitemonkey/issues/272) [#266](https://github.com/gabrielvieiraf/finitemonkey/issues/266) [#267](https://github.com/gabrielvieiraf/finitemonkey/issues/267) [#331](https://github.com/gabrielvieiraf/finitemonkey/issues/331) [#309](https://github.com/gabrielvieiraf/finitemonkey/issues/309) [#300](https://github.com/gabrielvieiraf/finitemonkey/issues/300) [#265](https://github.com/gabrielvieiraf/finitemonkey/issues/265) [#269](https://github.com/gabrielvieiraf/finitemonkey/issues/269) [#317](https://github.com/gabrielvieiraf/finitemonkey/issues/317) [#307](https://github.com/gabrielvieiraf/finitemonkey/issues/307) [#312](https://github.com/gabrielvieiraf/finitemonkey/issues/312) [#308](https://github.com/gabrielvieiraf/finitemonkey/issues/308) [#290](https://github.com/gabrielvieiraf/finitemonkey/issues/290) [#291](https://github.com/gabrielvieiraf/finitemonkey/issues/291) [#293](https://github.com/gabrielvieiraf/finitemonkey/issues/293) [#297](https://github.com/gabrielvieiraf/finitemonkey/issues/297) [#288](https://github.com/gabrielvieiraf/finitemonkey/issues/288) [#245](https://github.com/gabrielvieiraf/finitemonkey/issues/245) [#264](https://github.com/gabrielvieiraf/finitemonkey/issues/264) [#292](https://github.com/gabrielvieiraf/finitemonkey/issues/292) [#277](https://github.com/gabrielvieiraf/finitemonkey/issues/277) [#285](https://github.com/gabrielvieiraf/finitemonkey/issues/285) [#324](https://github.com/gabrielvieiraf/finitemonkey/issues/324) [#311](https://github.com/gabrielvieiraf/finitemonkey/issues/311) [#245](https://github.com/gabrielvieiraf/finitemonkey/issues/245) [#125](https://github.com/gabrielvieiraf/finitemonkey/issues/125) [#283](https://github.com/gabrielvieiraf/finitemonkey/issues/283) [#268](https://github.com/gabrielvieiraf/finitemonkey/issues/268) [#275](https://github.com/gabrielvieiraf/finitemonkey/issues/275) [#291](https://github.com/gabrielvieiraf/finitemonkey/issues/291) [#263](https://github.com/gabrielvieiraf/finitemonkey/issues/263) [#272](https://github.com/gabrielvieiraf/finitemonkey/issues/272) [#271](https://github.com/gabrielvieiraf/finitemonkey/issues/271) [#245](https://github.com/gabrielvieiraf/finitemonkey/issues/245) [#127](https://github.com/gabrielvieiraf/finitemonkey/issues/127) [#247](https://github.com/gabrielvieiraf/finitemonkey/issues/247) [#275](https://github.com/gabrielvieiraf/finitemonkey/issues/275) [#274](https://github.com/gabrielvieiraf/finitemonkey/issues/274) [#278](https://github.com/gabrielvieiraf/finitemonkey/issues/278) [#303](https://github.com/gabrielvieiraf/finitemonkey/issues/303) [#303](https://github.com/gabrielvieiraf/finitemonkey/issues/303) [#279](https://github.com/gabrielvieiraf/finitemonkey/issues/279) [#277](https://github.com/gabrielvieiraf/finitemonkey/issues/277) [#280](https://github.com/gabrielvieiraf/finitemonkey/issues/280) [#282](https://github.com/gabrielvieiraf/finitemonkey/issues/282) [#285](https://github.com/gabrielvieiraf/finitemonkey/issues/285) [#298](https://github.com/gabrielvieiraf/finitemonkey/issues/298) [#343](https://github.com/gabrielvieiraf/finitemonkey/issues/343) [#301](https://github.com/gabrielvieiraf/finitemonkey/issues/301) [#348](https://github.com/gabrielvieiraf/finitemonkey/issues/348) [#301](https://github.com/gabrielvieiraf/finitemonkey/issues/301) [#302](https://github.com/gabrielvieiraf/finitemonkey/issues/302) [#291](https://github.com/gabrielvieiraf/finitemonkey/issues/291) [#287](https://github.com/gabrielvieiraf/finitemonkey/issues/287) [#288](https://github.com/gabrielvieiraf/finitemonkey/issues/288) [#307](https://github.com/gabrielvieiraf/finitemonkey/issues/307) [#308](https://github.com/gabrielvieiraf/finitemonkey/issues/308) [#304](https://github.com/gabrielvieiraf/finitemonkey/issues/304) [#305](https://github.com/gabrielvieiraf/finitemonkey/issues/305) [#309](https://github.com/gabrielvieiraf/finitemonkey/issues/309) [#310](https://github.com/gabrielvieiraf/finitemonkey/issues/310) [#311](https://github.com/gabrielvieiraf/finitemonkey/issues/311) [#314](https://github.com/gabrielvieiraf/finitemonkey/issues/314) [#317](https://github.com/gabrielvieiraf/finitemonkey/issues/317) [#317](https://github.com/gabrielvieiraf/finitemonkey/issues/317) [#318](https://github.com/gabrielvieiraf/finitemonkey/issues/318) [#320](https://github.com/gabrielvieiraf/finitemonkey/issues/320) [#319](https://github.com/gabrielvieiraf/finitemonkey/issues/319) [#322](https://github.com/gabrielvieiraf/finitemonkey/issues/322) [#321](https://github.com/gabrielvieiraf/finitemonkey/issues/321) [#325](https://github.com/gabrielvieiraf/finitemonkey/issues/325) [#354](https://github.com/gabrielvieiraf/finitemonkey/issues/354) [#324](https://github.com/gabrielvieiraf/finitemonkey/issues/324) [#326](https://github.com/gabrielvieiraf/finitemonkey/issues/326) [#327](https://github.com/gabrielvieiraf/finitemonkey/issues/327) [#330](https://github.com/gabrielvieiraf/finitemonkey/issues/330) [#333](https://github.com/gabrielvieiraf/finitemonkey/issues/333) [#334](https://github.com/gabrielvieiraf/finitemonkey/issues/334) [#336](https://github.com/gabrielvieiraf/finitemonkey/issues/336) [#337](https://github.com/gabrielvieiraf/finitemonkey/issues/337) [#340](https://github.com/gabrielvieiraf/finitemonkey/issues/340) [#341](https://github.com/gabrielvieiraf/finitemonkey/issues/341) [#342](https://github.com/gabrielvieiraf/finitemonkey/issues/342) [#346](https://github.com/gabrielvieiraf/finitemonkey/issues/346) [#345](https://github.com/gabrielvieiraf/finitemonkey/issues/345) [126/#127](https://github.com/126/finitemonkey/issues/127) [#247](https://github.com/gabrielvieiraf/finitemonkey/issues/247) [#292](https://github.com/gabrielvieiraf/finitemonkey/issues/292) [#245](https://github.com/gabrielvieiraf/finitemonkey/issues/245)

## [0.1.0-next.40](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.39...v0.1.0-next.40) (2026-10-28)

### Features

* stage 2.5, rules that hold and work that finishes ([#256](https://github.com/gabrielvieiraf/finitemonkey/issues/256)) ([aba547c](https://github.com/gabrielvieiraf/finitemonkey/commit/aba547cadb4e97e14c033997906244fd9fa334ed)), closes [#233](https://github.com/gabrielvieiraf/finitemonkey/issues/233) [#234](https://github.com/gabrielvieiraf/finitemonkey/issues/234) [#235](https://github.com/gabrielvieiraf/finitemonkey/issues/235) [#248](https://github.com/gabrielvieiraf/finitemonkey/issues/248) [#242](https://github.com/gabrielvieiraf/finitemonkey/issues/242) [#121](https://github.com/gabrielvieiraf/finitemonkey/issues/121) [#236](https://github.com/gabrielvieiraf/finitemonkey/issues/236) [#237](https://github.com/gabrielvieiraf/finitemonkey/issues/237) [#239](https://github.com/gabrielvieiraf/finitemonkey/issues/239) [#238](https://github.com/gabrielvieiraf/finitemonkey/issues/238) [#240](https://github.com/gabrielvieiraf/finitemonkey/issues/240) [#241](https://github.com/gabrielvieiraf/finitemonkey/issues/241) [#243](https://github.com/gabrielvieiraf/finitemonkey/issues/243) [#249](https://github.com/gabrielvieiraf/finitemonkey/issues/249) [#244](https://github.com/gabrielvieiraf/finitemonkey/issues/244)

## [0.1.0-next.39](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.38...v0.1.0-next.39) (2026-10-28)

### Features

* stage 2, deciding well and not getting lost ([#255](https://github.com/gabrielvieiraf/finitemonkey/issues/255)) ([cb08700](https://github.com/gabrielvieiraf/finitemonkey/commit/cb087005048854f44ecf98ddf8e736e35105fb34)), closes [#252](https://github.com/gabrielvieiraf/finitemonkey/issues/252) [#253](https://github.com/gabrielvieiraf/finitemonkey/issues/253) [#254](https://github.com/gabrielvieiraf/finitemonkey/issues/254) [#195](https://github.com/gabrielvieiraf/finitemonkey/issues/195) [#63](https://github.com/gabrielvieiraf/finitemonkey/issues/63) [#199](https://github.com/gabrielvieiraf/finitemonkey/issues/199) [#79](https://github.com/gabrielvieiraf/finitemonkey/issues/79) [#204](https://github.com/gabrielvieiraf/finitemonkey/issues/204) [#80](https://github.com/gabrielvieiraf/finitemonkey/issues/80) [#190](https://github.com/gabrielvieiraf/finitemonkey/issues/190) [#74](https://github.com/gabrielvieiraf/finitemonkey/issues/74) [#191](https://github.com/gabrielvieiraf/finitemonkey/issues/191) [#86](https://github.com/gabrielvieiraf/finitemonkey/issues/86) [#194](https://github.com/gabrielvieiraf/finitemonkey/issues/194) [#81](https://github.com/gabrielvieiraf/finitemonkey/issues/81) [#198](https://github.com/gabrielvieiraf/finitemonkey/issues/198) [#82](https://github.com/gabrielvieiraf/finitemonkey/issues/82) [#200](https://github.com/gabrielvieiraf/finitemonkey/issues/200) [#83](https://github.com/gabrielvieiraf/finitemonkey/issues/83) [#207](https://github.com/gabrielvieiraf/finitemonkey/issues/207) [#84](https://github.com/gabrielvieiraf/finitemonkey/issues/84) [#208](https://github.com/gabrielvieiraf/finitemonkey/issues/208) [#85](https://github.com/gabrielvieiraf/finitemonkey/issues/85) [#209](https://github.com/gabrielvieiraf/finitemonkey/issues/209) [#87](https://github.com/gabrielvieiraf/finitemonkey/issues/87) [#210](https://github.com/gabrielvieiraf/finitemonkey/issues/210) [#68](https://github.com/gabrielvieiraf/finitemonkey/issues/68) [#211](https://github.com/gabrielvieiraf/finitemonkey/issues/211) [#69](https://github.com/gabrielvieiraf/finitemonkey/issues/69) [#212](https://github.com/gabrielvieiraf/finitemonkey/issues/212) [#77](https://github.com/gabrielvieiraf/finitemonkey/issues/77) [#213](https://github.com/gabrielvieiraf/finitemonkey/issues/213) [#78](https://github.com/gabrielvieiraf/finitemonkey/issues/78) [#214](https://github.com/gabrielvieiraf/finitemonkey/issues/214) [#67](https://github.com/gabrielvieiraf/finitemonkey/issues/67) [#215](https://github.com/gabrielvieiraf/finitemonkey/issues/215) [#65](https://github.com/gabrielvieiraf/finitemonkey/issues/65) [#216](https://github.com/gabrielvieiraf/finitemonkey/issues/216) [#66](https://github.com/gabrielvieiraf/finitemonkey/issues/66) [#217](https://github.com/gabrielvieiraf/finitemonkey/issues/217) [#75](https://github.com/gabrielvieiraf/finitemonkey/issues/75) [#218](https://github.com/gabrielvieiraf/finitemonkey/issues/218) [#76](https://github.com/gabrielvieiraf/finitemonkey/issues/76) [#219](https://github.com/gabrielvieiraf/finitemonkey/issues/219) [#88](https://github.com/gabrielvieiraf/finitemonkey/issues/88) [#220](https://github.com/gabrielvieiraf/finitemonkey/issues/220) [#89](https://github.com/gabrielvieiraf/finitemonkey/issues/89) [#224](https://github.com/gabrielvieiraf/finitemonkey/issues/224) [#90](https://github.com/gabrielvieiraf/finitemonkey/issues/90) [#221](https://github.com/gabrielvieiraf/finitemonkey/issues/221) [#92](https://github.com/gabrielvieiraf/finitemonkey/issues/92) [#222](https://github.com/gabrielvieiraf/finitemonkey/issues/222) [#93](https://github.com/gabrielvieiraf/finitemonkey/issues/93) [#223](https://github.com/gabrielvieiraf/finitemonkey/issues/223) [#91](https://github.com/gabrielvieiraf/finitemonkey/issues/91) [#226](https://github.com/gabrielvieiraf/finitemonkey/issues/226) [#95](https://github.com/gabrielvieiraf/finitemonkey/issues/95) [#225](https://github.com/gabrielvieiraf/finitemonkey/issues/225) [#94](https://github.com/gabrielvieiraf/finitemonkey/issues/94) [#227](https://github.com/gabrielvieiraf/finitemonkey/issues/227) [#96](https://github.com/gabrielvieiraf/finitemonkey/issues/96) [#228](https://github.com/gabrielvieiraf/finitemonkey/issues/228) [#97](https://github.com/gabrielvieiraf/finitemonkey/issues/97) [#230](https://github.com/gabrielvieiraf/finitemonkey/issues/230) [#99](https://github.com/gabrielvieiraf/finitemonkey/issues/99) [#189](https://github.com/gabrielvieiraf/finitemonkey/issues/189) [#225](https://github.com/gabrielvieiraf/finitemonkey/issues/225) [#221](https://github.com/gabrielvieiraf/finitemonkey/issues/221)

## [0.1.0-next.38](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.37...v0.1.0-next.38) (2026-10-28)

### Features

* **audit:** log the person's requests and find what never reached a document ([#189](https://github.com/gabrielvieiraf/finitemonkey/issues/189)) ([93a04d1](https://github.com/gabrielvieiraf/finitemonkey/commit/93a04d17c5847c3517d93de25f6330bb95d078be)), closes [#187](https://github.com/gabrielvieiraf/finitemonkey/issues/187) [#185](https://github.com/gabrielvieiraf/finitemonkey/issues/185) [#182](https://github.com/gabrielvieiraf/finitemonkey/issues/182) [#179](https://github.com/gabrielvieiraf/finitemonkey/issues/179) [#176](https://github.com/gabrielvieiraf/finitemonkey/issues/176) [#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173) [#62](https://github.com/gabrielvieiraf/finitemonkey/issues/62)

## [0.1.0-next.37](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.36...v0.1.0-next.37) (2026-10-28)

### Features

* **parity:** parity matrix of the code being replaced and the parity check ([#187](https://github.com/gabrielvieiraf/finitemonkey/issues/187)) ([33df7c5](https://github.com/gabrielvieiraf/finitemonkey/commit/33df7c5369be8c8c146e0e70e337d9425a42cc32)), closes [#176](https://github.com/gabrielvieiraf/finitemonkey/issues/176) [#185](https://github.com/gabrielvieiraf/finitemonkey/issues/185) [#182](https://github.com/gabrielvieiraf/finitemonkey/issues/182) [#179](https://github.com/gabrielvieiraf/finitemonkey/issues/179) [#176](https://github.com/gabrielvieiraf/finitemonkey/issues/176) [#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173) [#60](https://github.com/gabrielvieiraf/finitemonkey/issues/60)

## [0.1.0-next.36](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.35...v0.1.0-next.36) (2026-10-28)

### Features

* **budget:** agent spend per task, day and month with ceilings and a person release ([#185](https://github.com/gabrielvieiraf/finitemonkey/issues/185)) ([8470c59](https://github.com/gabrielvieiraf/finitemonkey/commit/8470c59bf2867d2c483bf819219ebca8662cbf9d)), closes [#182](https://github.com/gabrielvieiraf/finitemonkey/issues/182) [#179](https://github.com/gabrielvieiraf/finitemonkey/issues/179) [#176](https://github.com/gabrielvieiraf/finitemonkey/issues/176) [#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173) [#59](https://github.com/gabrielvieiraf/finitemonkey/issues/59)

## [0.1.0-next.35](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.34...v0.1.0-next.35) (2026-10-28)

### Features

* **git:** pr open with scope gate, fresh base, stacked branches and generated checklist ([#184](https://github.com/gabrielvieiraf/finitemonkey/issues/184)) ([417f111](https://github.com/gabrielvieiraf/finitemonkey/commit/417f111ccfab4c754e5b2a97c0bbe02d575a10ce)), closes [#73](https://github.com/gabrielvieiraf/finitemonkey/issues/73) [#180](https://github.com/gabrielvieiraf/finitemonkey/issues/180) [#174](https://github.com/gabrielvieiraf/finitemonkey/issues/174) [#74](https://github.com/gabrielvieiraf/finitemonkey/issues/74)

## [0.1.0-next.34](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.33...v0.1.0-next.34) (2026-10-28)

### Features

* **cost:** cost model script with a recalculating CSV, provider limits and cost check ([#182](https://github.com/gabrielvieiraf/finitemonkey/issues/182)) ([d4e009b](https://github.com/gabrielvieiraf/finitemonkey/commit/d4e009bc74a7e0702c189d1c7c1220ed836e53f9)), closes [#179](https://github.com/gabrielvieiraf/finitemonkey/issues/179) [#176](https://github.com/gabrielvieiraf/finitemonkey/issues/176) [#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173) [#58](https://github.com/gabrielvieiraf/finitemonkey/issues/58)
* **decide:** decision records with criteria before options and the decision check ([#176](https://github.com/gabrielvieiraf/finitemonkey/issues/176)) ([e9583c2](https://github.com/gabrielvieiraf/finitemonkey/commit/e9583c222a745b87a7500573e66c58d7d8c8cf9d)), closes [#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173) [#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173) [#57](https://github.com/gabrielvieiraf/finitemonkey/issues/57)
* **git:** merge protocol with integration worktree, classes C0 to C8 and stops ([#180](https://github.com/gabrielvieiraf/finitemonkey/issues/180)) ([e68939f](https://github.com/gabrielvieiraf/finitemonkey/commit/e68939fb1aaba9764964a2c8a025f298a5470d6a)), closes [#72](https://github.com/gabrielvieiraf/finitemonkey/issues/72) [#174](https://github.com/gabrielvieiraf/finitemonkey/issues/174) [#74](https://github.com/gabrielvieiraf/finitemonkey/issues/74)
* **plugin:** optional report output style that keeps the coding instructions ([#229](https://github.com/gabrielvieiraf/finitemonkey/issues/229)) ([8427c13](https://github.com/gabrielvieiraf/finitemonkey/commit/8427c138ea8f8426d47c9103944138def5d52c97)), closes [#98](https://github.com/gabrielvieiraf/finitemonkey/issues/98)
* **research:** research skill, read-only researcher agent and the research check ([#179](https://github.com/gabrielvieiraf/finitemonkey/issues/179)) ([f22bca1](https://github.com/gabrielvieiraf/finitemonkey/commit/f22bca1484e3bbf0c7e7099d4bef5e268015f6ae)), closes [#176](https://github.com/gabrielvieiraf/finitemonkey/issues/176) [#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173) [#56](https://github.com/gabrielvieiraf/finitemonkey/issues/56)

### Bug Fixes

* **wt:** keep SessionStart off git without linked worktrees, wait longer for the lock ([#232](https://github.com/gabrielvieiraf/finitemonkey/issues/232)) ([fa1ae6c](https://github.com/gabrielvieiraf/finitemonkey/commit/fa1ae6c71e0e491d82433599429cb82539b96dec)), closes [#170](https://github.com/gabrielvieiraf/finitemonkey/issues/170)

## [0.1.0-next.33](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.32...v0.1.0-next.33) (2026-10-27)

### Features

* **git:** wt list, clean, archive, purge and doctor with cleanup classes ([#174](https://github.com/gabrielvieiraf/finitemonkey/issues/174)) ([b0e1b93](https://github.com/gabrielvieiraf/finitemonkey/commit/b0e1b93387205e0b1b0933e00fc53724e524c137)), closes [#71](https://github.com/gabrielvieiraf/finitemonkey/issues/71) [#170](https://github.com/gabrielvieiraf/finitemonkey/issues/170)

## [0.1.0-next.32](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.31...v0.1.0-next.32) (2026-10-27)

### Features

* **plan:** plan init, plan check and plan consolidate for the docs/plan folder ([#173](https://github.com/gabrielvieiraf/finitemonkey/issues/173)) ([c1ec428](https://github.com/gabrielvieiraf/finitemonkey/commit/c1ec428682c349a0c6c0556a5d472d8245163158)), closes [#169](https://github.com/gabrielvieiraf/finitemonkey/issues/169) [#169](https://github.com/gabrielvieiraf/finitemonkey/issues/169) [#61](https://github.com/gabrielvieiraf/finitemonkey/issues/61)

## [0.1.0-next.31](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.30...v0.1.0-next.31) (2026-10-27)

### Features

* **git:** worktree registry with capture and adoption of every worktree ([#170](https://github.com/gabrielvieiraf/finitemonkey/issues/170)) ([8f3aca7](https://github.com/gabrielvieiraf/finitemonkey/commit/8f3aca7bc484ef643549d98cd36cb9645f3eb96a)), closes [#70](https://github.com/gabrielvieiraf/finitemonkey/issues/70)
* **map:** on-demand code map of top-level definitions cached by tree hash ([#171](https://github.com/gabrielvieiraf/finitemonkey/issues/171)) ([bd0b57c](https://github.com/gabrielvieiraf/finitemonkey/commit/bd0b57c88ac2752b203482a49a6063904df256e5)), closes [#55](https://github.com/gabrielvieiraf/finitemonkey/issues/55)

## [0.1.0-next.30](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.29...v0.1.0-next.30) (2026-10-27)

### Features

* **plan:** inventory of what the code does today and the inventory gate check ([#169](https://github.com/gabrielvieiraf/finitemonkey/issues/169)) ([c40962f](https://github.com/gabrielvieiraf/finitemonkey/commit/c40962f39b9f5ee7366411f76ba8bc426e23f359)), closes [#54](https://github.com/gabrielvieiraf/finitemonkey/issues/54)

## [0.1.0-next.29](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.28...v0.1.0-next.29) (2026-10-27)

### Features

* **deps:** warn about new packages before they are installed ([#168](https://github.com/gabrielvieiraf/finitemonkey/issues/168)) ([45f192b](https://github.com/gabrielvieiraf/finitemonkey/commit/45f192b4b88941a090a7421dc16340c41a9f2556)), closes [#64](https://github.com/gabrielvieiraf/finitemonkey/issues/64)

## [0.1.0-next.28](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.27...v0.1.0-next.28) (2026-10-27)

### Features

* **guards:** catch sensitive commands another hook rewrote after the check ([#165](https://github.com/gabrielvieiraf/finitemonkey/issues/165)) ([3acace6](https://github.com/gabrielvieiraf/finitemonkey/commit/3acace63c3c670d5fb7ea90453a50f5b8a56f276)), closes [#48](https://github.com/gabrielvieiraf/finitemonkey/issues/48) [#162](https://github.com/gabrielvieiraf/finitemonkey/issues/162) [#159](https://github.com/gabrielvieiraf/finitemonkey/issues/159) [#155](https://github.com/gabrielvieiraf/finitemonkey/issues/155) [#152](https://github.com/gabrielvieiraf/finitemonkey/issues/152) [#159](https://github.com/gabrielvieiraf/finitemonkey/issues/159) [#45](https://github.com/gabrielvieiraf/finitemonkey/issues/45)

## [0.1.0-next.27](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.26...v0.1.0-next.27) (2026-10-27)

### Features

* **install:** opt-in sandbox in the person's local settings with --sandbox ([#164](https://github.com/gabrielvieiraf/finitemonkey/issues/164)) ([c296548](https://github.com/gabrielvieiraf/finitemonkey/commit/c296548506d0c2277e7cb8a8c3af35795d36e56f)), closes [#51](https://github.com/gabrielvieiraf/finitemonkey/issues/51) [#131](https://github.com/gabrielvieiraf/finitemonkey/issues/131) [#51](https://github.com/gabrielvieiraf/finitemonkey/issues/51) [#131](https://github.com/gabrielvieiraf/finitemonkey/issues/131)

## [0.1.0-next.26](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.25...v0.1.0-next.26) (2026-10-27)

### Features

* **review:** critique skill with reproducible must-fix findings checked on base and head ([#163](https://github.com/gabrielvieiraf/finitemonkey/issues/163)) ([82811ad](https://github.com/gabrielvieiraf/finitemonkey/commit/82811ade845d02ca5a29986d84201f829659c22b)), closes [#160](https://github.com/gabrielvieiraf/finitemonkey/issues/160) [#38](https://github.com/gabrielvieiraf/finitemonkey/issues/38)

## [0.1.0-next.25](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.24...v0.1.0-next.25) (2026-10-27)

### Features

* **gain:** an honest scoreboard from the local log and evidence ledgers ([#162](https://github.com/gabrielvieiraf/finitemonkey/issues/162)) ([3e29cc3](https://github.com/gabrielvieiraf/finitemonkey/commit/3e29cc32fcf406bd426d845fc8ec73e3e8ee7726)), closes [#46](https://github.com/gabrielvieiraf/finitemonkey/issues/46) [#159](https://github.com/gabrielvieiraf/finitemonkey/issues/159) [#155](https://github.com/gabrielvieiraf/finitemonkey/issues/155) [#41](https://github.com/gabrielvieiraf/finitemonkey/issues/41)

## [0.1.0-next.24](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.23...v0.1.0-next.24) (2026-10-27)

### Features

* **statusline:** gate state, active task and "gate did not run" in the status bar ([#161](https://github.com/gabrielvieiraf/finitemonkey/issues/161)) ([6523377](https://github.com/gabrielvieiraf/finitemonkey/commit/6523377ef36684c907eaac75377688d0c8818834)), closes [#41](https://github.com/gabrielvieiraf/finitemonkey/issues/41) [#151](https://github.com/gabrielvieiraf/finitemonkey/issues/151)

## [0.1.0-next.23](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.22...v0.1.0-next.23) (2026-10-27)

### Features

* **review:** read-only reviewer and verifier agents fed by a review packet ([#160](https://github.com/gabrielvieiraf/finitemonkey/issues/160)) ([aba4b5a](https://github.com/gabrielvieiraf/finitemonkey/commit/aba4b5a978d9187d7dd6a1921ef385af11d3a3a8)), closes [#151](https://github.com/gabrielvieiraf/finitemonkey/issues/151) [#151](https://github.com/gabrielvieiraf/finitemonkey/issues/151) [#37](https://github.com/gabrielvieiraf/finitemonkey/issues/37)

## [0.1.0-next.22](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.21...v0.1.0-next.22) (2026-10-27)

### Features

* **hooks:** three-line factual reasons for the model, a human line for the person ([#159](https://github.com/gabrielvieiraf/finitemonkey/issues/159)) ([a83072b](https://github.com/gabrielvieiraf/finitemonkey/commit/a83072be216a6e93eb560bc64106a79ac38748f6)), closes [#45](https://github.com/gabrielvieiraf/finitemonkey/issues/45) [#155](https://github.com/gabrielvieiraf/finitemonkey/issues/155) [#155](https://github.com/gabrielvieiraf/finitemonkey/issues/155)

## [0.1.0-next.21](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.20...v0.1.0-next.21) (2026-10-27)

### Features

* **look:** capture changed screens at 1440 and 390 px and the look gate check ([#158](https://github.com/gabrielvieiraf/finitemonkey/issues/158)) ([4af3906](https://github.com/gabrielvieiraf/finitemonkey/commit/4af39061cacf5ceadd057c2377a89ed3373240a6)), closes [#34](https://github.com/gabrielvieiraf/finitemonkey/issues/34) [#154](https://github.com/gabrielvieiraf/finitemonkey/issues/154) [#154](https://github.com/gabrielvieiraf/finitemonkey/issues/154)

## [0.1.0-next.20](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.19...v0.1.0-next.20) (2026-10-27)

### Features

* **git:** git hooks through husky, lefthook or pre-commit, and finitemonkey ci gate ([#157](https://github.com/gabrielvieiraf/finitemonkey/issues/157)) ([c90ac3c](https://github.com/gabrielvieiraf/finitemonkey/commit/c90ac3c8817b9f2a5922f3c740211f0a07b90ddb)), closes [#149](https://github.com/gabrielvieiraf/finitemonkey/issues/149) [#42](https://github.com/gabrielvieiraf/finitemonkey/issues/42)

## [0.1.0-next.19](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.18...v0.1.0-next.19) (2026-10-27)

### Features

* **secrets:** provider runbooks for incidents and an opt-in live-key check ([#156](https://github.com/gabrielvieiraf/finitemonkey/issues/156)) ([725d59e](https://github.com/gabrielvieiraf/finitemonkey/commit/725d59e1eca07fddb081140cdb939fd7827666bc)), closes [#151](https://github.com/gabrielvieiraf/finitemonkey/issues/151) [#151](https://github.com/gabrielvieiraf/finitemonkey/issues/151) [#49](https://github.com/gabrielvieiraf/finitemonkey/issues/49)

### Bug Fixes

* **git:** give the safety snapshot and the Windows hook timing more room ([#166](https://github.com/gabrielvieiraf/finitemonkey/issues/166)) ([81c5e2d](https://github.com/gabrielvieiraf/finitemonkey/commit/81c5e2d03a7cdb4e0a7c30a7ef11e91aa4c89c06))

## [0.1.0-next.18](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.17...v0.1.0-next.18) (2026-10-27)

### Features

* **gate:** fm off and fm on typed by the person pause the gate for one session ([#155](https://github.com/gabrielvieiraf/finitemonkey/issues/155)) ([a9be0bb](https://github.com/gabrielvieiraf/finitemonkey/commit/a9be0bb38637e13297fa324ed81e0edbac9b2138)), closes [#47](https://github.com/gabrielvieiraf/finitemonkey/issues/47) [#152](https://github.com/gabrielvieiraf/finitemonkey/issues/152) [#152](https://github.com/gabrielvieiraf/finitemonkey/issues/152)

## [0.1.0-next.17](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.16...v0.1.0-next.17) (2026-10-27)

### Features

* **gate:** runtime check starts the app and calls one route ([#154](https://github.com/gabrielvieiraf/finitemonkey/issues/154)) ([36ac3ba](https://github.com/gabrielvieiraf/finitemonkey/commit/36ac3ba04810e57b88c40e7ee593fcf55af579d9)), closes [#40](https://github.com/gabrielvieiraf/finitemonkey/issues/40) [#151](https://github.com/gabrielvieiraf/finitemonkey/issues/151)

## [0.1.0-next.16](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.15...v0.1.0-next.16) (2026-10-27)

### Features

* **gate:** callers check for removed or renamed symbols that are still called ([#150](https://github.com/gabrielvieiraf/finitemonkey/issues/150)) ([4c5f335](https://github.com/gabrielvieiraf/finitemonkey/commit/4c5f335cd4c431f603710345b3e5f4199054e746)), closes [#39](https://github.com/gabrielvieiraf/finitemonkey/issues/39)
* **policy:** guard modes off, shadow and active from a project policy file ([#152](https://github.com/gabrielvieiraf/finitemonkey/issues/152)) ([767bbe2](https://github.com/gabrielvieiraf/finitemonkey/commit/767bbe2edcefca4dc787ee8c71b5457bde26e6c8)), closes [#44](https://github.com/gabrielvieiraf/finitemonkey/issues/44)

## [0.1.0-next.15](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.14...v0.1.0-next.15) (2026-10-26)

### Features

* **gate:** compute task size from the real diff and touched paths ([#148](https://github.com/gabrielvieiraf/finitemonkey/issues/148)) ([f271bdd](https://github.com/gabrielvieiraf/finitemonkey/commit/f271bdd03ebeaaf3f047a5f77c8c8d74329a52cd)), closes [#52](https://github.com/gabrielvieiraf/finitemonkey/issues/52)
* **secrets:** warn on secrets in process args, disabled TLS and credentials in git remotes ([#149](https://github.com/gabrielvieiraf/finitemonkey/issues/149)) ([e821dd7](https://github.com/gabrielvieiraf/finitemonkey/commit/e821dd7a4a2806678e100c062f5d27d172f5dd9a)), closes [#50](https://github.com/gabrielvieiraf/finitemonkey/issues/50)

## [0.1.0-next.14](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.13...v0.1.0-next.14) (2026-10-26)

### Features

* **plugin:** next channel as its own marketplace, and doctor flags both enabled ([#146](https://github.com/gabrielvieiraf/finitemonkey/issues/146)) ([0328318](https://github.com/gabrielvieiraf/finitemonkey/commit/03283183abefbe25e1cd3be9091f394292257ea0)), closes [#28](https://github.com/gabrielvieiraf/finitemonkey/issues/28)

## [0.1.0-next.13](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.12...v0.1.0-next.13) (2026-10-26)

### Features

* **init:** optional look back at past local Claude Code sessions ([#145](https://github.com/gabrielvieiraf/finitemonkey/issues/145)) ([66852fb](https://github.com/gabrielvieiraf/finitemonkey/commit/66852fb8f4e3cd6bde7c307cd87778154e7b1d72)), closes [#30](https://github.com/gabrielvieiraf/finitemonkey/issues/30)

## [0.1.0-next.12](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.11...v0.1.0-next.12) (2026-10-26)

### Features

* **platform:** resolve .cmd shims, warn on WSL mounts and synced folders, check autocrlf ([#144](https://github.com/gabrielvieiraf/finitemonkey/issues/144)) ([15d38f1](https://github.com/gabrielvieiraf/finitemonkey/commit/15d38f168e4cc9291ac48d659846714ddf85b8b6)), closes [#31](https://github.com/gabrielvieiraf/finitemonkey/issues/31)

## [0.1.0-next.11](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.10...v0.1.0-next.11) (2026-10-26)

### Features

* **doctor:** add doctor --fix and doctor --report ([#140](https://github.com/gabrielvieiraf/finitemonkey/issues/140)) ([1385876](https://github.com/gabrielvieiraf/finitemonkey/commit/13858768780089c38bd314d2f006da16c161f65e)), closes [#23](https://github.com/gabrielvieiraf/finitemonkey/issues/23) [#137](https://github.com/gabrielvieiraf/finitemonkey/issues/137) [#21](https://github.com/gabrielvieiraf/finitemonkey/issues/21) [#137](https://github.com/gabrielvieiraf/finitemonkey/issues/137)
* **doctor:** fire each registered hook with a synthetic event and validate hooks.json ([#137](https://github.com/gabrielvieiraf/finitemonkey/issues/137)) ([bd289e1](https://github.com/gabrielvieiraf/finitemonkey/commit/bd289e1178d313ac2bc381ead0a84164b9673fb9)), closes [#21](https://github.com/gabrielvieiraf/finitemonkey/issues/21) [#134](https://github.com/gabrielvieiraf/finitemonkey/issues/134) [#22](https://github.com/gabrielvieiraf/finitemonkey/issues/22) [#136](https://github.com/gabrielvieiraf/finitemonkey/issues/136)
* **doctor:** report the settings, tools and files that weaken the guards ([#134](https://github.com/gabrielvieiraf/finitemonkey/issues/134)) ([6de28a7](https://github.com/gabrielvieiraf/finitemonkey/commit/6de28a7b03bc688d386c59e279538dbcfe2cff9b)), closes [#22](https://github.com/gabrielvieiraf/finitemonkey/issues/22)
* **install:** managed block in AGENTS.md imported from CLAUDE.md, and a doctor line ceiling ([#136](https://github.com/gabrielvieiraf/finitemonkey/issues/136)) ([4cec779](https://github.com/gabrielvieiraf/finitemonkey/commit/4cec779c4a7fe4f330782230fded94bc3081a4fa)), closes [#24](https://github.com/gabrielvieiraf/finitemonkey/issues/24)
* **schema:** publish JSON schemas generated from the types, with add-only tests ([#139](https://github.com/gabrielvieiraf/finitemonkey/issues/139)) ([01e1e2c](https://github.com/gabrielvieiraf/finitemonkey/commit/01e1e2c8bb47c7b3681913929432b599261830e8)), closes [#26](https://github.com/gabrielvieiraf/finitemonkey/issues/26)
* **update:** per-version migrations applied in semver order with backup ([#138](https://github.com/gabrielvieiraf/finitemonkey/issues/138)) ([99e5e1b](https://github.com/gabrielvieiraf/finitemonkey/commit/99e5e1b2f7fbc7ca55d64f8a97c9b6e05094915c)), closes [#19](https://github.com/gabrielvieiraf/finitemonkey/issues/19)

## [0.1.0-next.10](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.9...v0.1.0-next.10) (2026-10-26)

### Features

* **i18n:** full language detection order and the Claude Code language setting ([#132](https://github.com/gabrielvieiraf/finitemonkey/issues/132)) ([44fbd16](https://github.com/gabrielvieiraf/finitemonkey/commit/44fbd16bdcc1a198971bc163b454d089333aa58b)), closes [#17](https://github.com/gabrielvieiraf/finitemonkey/issues/17)
* **i18n:** plural forms, review status per key and per-language generated files ([#133](https://github.com/gabrielvieiraf/finitemonkey/issues/133)) ([a04d053](https://github.com/gabrielvieiraf/finitemonkey/commit/a04d053ac118873de407a977edc2249aefb5ecaf)), closes [#18](https://github.com/gabrielvieiraf/finitemonkey/issues/18)

## [0.1.0-next.9](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.8...v0.1.0-next.9) (2026-10-26)

### Features

* **install:** ask before default-branch pushes and deploys, block reads outside the project ([#131](https://github.com/gabrielvieiraf/finitemonkey/issues/131)) ([816e2fb](https://github.com/gabrielvieiraf/finitemonkey/commit/816e2fb6e6172b0999da887f67fd2f297d29b055)), closes [#51](https://github.com/gabrielvieiraf/finitemonkey/issues/51)

## [0.1.0-next.8](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.7...v0.1.0-next.8) (2026-10-26)

### Features

* **install:** init writes a project verify skill that runs the fast gate ([#130](https://github.com/gabrielvieiraf/finitemonkey/issues/130)) ([2f2fc44](https://github.com/gabrielvieiraf/finitemonkey/commit/2f2fc44dbb07dde6113f65ad7586b4f1573c592d)), closes [#43](https://github.com/gabrielvieiraf/finitemonkey/issues/43)

## [0.1.0-next.7](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.6...v0.1.0-next.7) (2026-10-26)

### Bug Fixes

* **git:** take the user's identity from git var so GIT_AUTHOR_EMAIL counts as their own ([#128](https://github.com/gabrielvieiraf/finitemonkey/issues/128)) ([ca4196a](https://github.com/gabrielvieiraf/finitemonkey/commit/ca4196ad64ac044c7d22709b0d7887f3e93dcd2e))

## [0.1.0-next.6](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.5...v0.1.0-next.6) (2026-10-26)

### Features

* **git:** destructive git guard, snapshot, undo, rescue, merge verify and prod-edit guard ([#120](https://github.com/gabrielvieiraf/finitemonkey/issues/120)) ([67884b4](https://github.com/gabrielvieiraf/finitemonkey/commit/67884b4fd8ec297d8bc415552df08ac7cffe2d94))

## [0.1.0-next.5](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.4...v0.1.0-next.5) (2026-10-26)

### Features

* **prose:** check for machine-written text patterns in docs, commits, PRs and issues ([#36](https://github.com/gabrielvieiraf/finitemonkey/issues/36)) ([683662f](https://github.com/gabrielvieiraf/finitemonkey/commit/683662f809ed3d6915e54d7ae7ec2fb6aaeafb9b))

## [0.1.0-next.4](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.3...v0.1.0-next.4) (2026-10-26)

### Features

* **gate:** done gate with task contract, self-run evidence and test guards ([#20](https://github.com/gabrielvieiraf/finitemonkey/issues/20)) ([32a2372](https://github.com/gabrielvieiraf/finitemonkey/commit/32a237295e68021955148af7fe70804626d48731))

## [0.1.0-next.3](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.2...v0.1.0-next.3) (2026-10-25)

### Features

* **install:** init, update e uninstall com backup e plugin para o claude code ([#11](https://github.com/gabrielvieiraf/finitemonkey/issues/11)) ([abf4d02](https://github.com/gabrielvieiraf/finitemonkey/commit/abf4d022bd601562b07adcbe5b9cdf5986c249b7))

## [0.1.0-next.2](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.1.0-next.1...v0.1.0-next.2) (2026-10-25)

### Features

* **secrets:** trava de segredos na escrita, no comando, no prompt e no commit ([#9](https://github.com/gabrielvieiraf/finitemonkey/issues/9)) ([50d56dd](https://github.com/gabrielvieiraf/finitemonkey/commit/50d56dd5196fa104f28ead05cee7231bb36231a3))

## [0.1.0-next.1](https://github.com/gabrielvieiraf/finitemonkey/compare/v0.0.0...v0.1.0-next.1) (2026-10-25)

### Features

* fundação da cli com contrato json, idiomas, doctor e hooks ([#7](https://github.com/gabrielvieiraf/finitemonkey/issues/7)) ([59520b7](https://github.com/gabrielvieiraf/finitemonkey/commit/59520b77cad9be36af68c355140ad85bceb5b2d9))

### Bug Fixes

* **release:** preset de changelog compatível com o semantic-release ([#8](https://github.com/gabrielvieiraf/finitemonkey/issues/8)) ([43ccefc](https://github.com/gabrielvieiraf/finitemonkey/commit/43ccefc0597380d64c3d11bfc0a0928a825c6cea))
