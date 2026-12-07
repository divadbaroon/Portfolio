# Material transition studies

Built in `public/lab/modules/material.js`. The first five transform a completed synthetic Trio session into twelve event rows. The next five transform those same twelve rows into five illustrative behavior bands. All twelve `data-lineage=e0…e11` objects survive every progress value. Their start and end positions are shared across variants and with the next boundary.

## Distinct techniques

| ID | Study | Continuity / 5 | Clarity / 5 | Beauty / 5 | Smoothness / 5 | Review |
|---|---|---:|---:|---:|---:|---|
| I1 | Event rain | 5 | 4 | 4 | provisional | Each highlight leaves the actual editor, chat, Run, console or focus region and settles into a row. Strong causal reading; dense during the middle third. |
| I2 | Block relay | 5 | 3 | 4 | provisional | Seven descendants of every action break into a tile relay and reconstruct that action's row. Attractive rhythm; source meaning is briefly reduced to event ordinal. |
| I3 | Scanner | 5 | 4 | 4 | provisional | A translated line activates source marks in vertical order; each then travels to its row. No animated mask or clip-path. Needs the rich source frame to explain the scan. |
| I4 | Cursor dive | 4 | 3 | 3 | provisional | One camera zooms around the editor; those same action marks become enlarged row text before pulling back. Perspective is legible, but some identities leave the viewport temporarily. |
| I5 | Exploded planes | 5 | 4 | 4 | provisional | UI planes separate in depth while their action marks lift into the event layer. Best link to the opening stack; extra depth makes the midpoint busy. |
| II1 | Lane fusion | 5 | 5 | 4 | provisional | Rows sort by illustrative behavior, then fuse into adjacent bands. Event ordinals remain. Strongest combination of clarity and traceability. |
| II2 | Time-axis compression | 5 | 4 | 5 | provisional | Every row becomes one time-positioned tick before regrouping into bands. Calm and spatially distinct. The miniature ticks need an endpoint hold. |
| II3 | Accordion | 5 | 4 | 4 | provisional | Rows fold in alternating shallow depth while collapsing into group bands. More restrained than stacked windows; labels should remain rich. |
| II4 | Braided paths | 5 | 3 | 3 | provisional | Group-specific arcs make the sorting visible. Reversible and deterministic; crossings create more work for the viewer. |
| II5 | Stacked windows | 5 | 3 | 4 | provisional | Events first collect into a layered folio, then unfold into bands. Good stack language; stacking temporarily occludes some event text. |

Reviewer scores are judgments, not empirical user-study results. Smoothness is left provisional for the integrated gallery's measured browser trace, rather than assuming 60 fps from transform-only animation.

## Visual review and corrections

Inspected each study at 0%, 25%, 50%, 75% and 100% in Chromium. Fixed a scaled border-radius artifact on the log enclosure, improved dark-interface text contrast, removed duplicate source snippets at the initial endpoint, constrained row labels while their carriers are narrow, recentered the zoom camera, and maintained the IDE's white task and Cosmo panels under the all-dark gallery setting. The rich source uses real Trio constructs and the exact setup line from the brief.

The ten studies were then mounted in Chromium, Firefox and WebKit. All retained twelve lineage objects, produced finite transforms, and returned byte-for-byte identical lineage transforms when scrubbing from 25% forward to 100% and back to 25%. This checks determinism and basic browser rendering, not full Safari UI testing or a frame-rate guarantee.

## Data and interpretation

Names include `KEYSTROKE`, `CODE_TYPE`, `RUN_REQUEST`, `RUN_RESULT`, `CHAT_QUERY`, `CHAT_RESPONSE`, `CODE_PASTE`, `TEST_CASE_RESULT` and `WINDOW_BLUR`, verified against the supplied synthetic export. The twelve-row sequence and displayed timing are curated illustration, not a participant record. Identifiers, emails and raw participant exports are not included. Grouping into behaviors is illustrative; the focus-loss mark is explicitly **Pause · unclassified**, not evidence of thinking. No transition asserts a learning outcome.

## Replay for content format A

`mountIDE(stage).render(progress)` starts with unfinished code. It shows typing, a question to Cosmo, a typing indicator, a helpful answer, edits to the nursery, Run, output, then four passing tests. The cursor follows curved paths. The caller may synchronise its event-log entries to progress: timer edit ≈0.19; question ≈0.35; response ≈0.49; nursery edit 0.56–0.73; Run ≈0.80; output ≈0.90; tests ≈0.95. It is a synthetic view-only replay, not an execution engine.

## Best pairings

- Format A: I1 event rain → II1 lane fusion. Easiest way to identify the actions just watched.
- Format B: I3 scanner → II3 accordion. Anchored annotations explain what the scanner reveals and what the folds aggregate.
- Format C: I2 block relay → II2 time-axis compression. Visitor-produced marks make the intermediate tiles and ticks tangible; keep the actual interaction outside the animation.

Prefer I5 when the opening stack becomes the main visual metaphor. Treat I4 and II4 as breadth experiments, not shortlist leaders.

## Integrated review

Reviewed the content and animatic routes in Chromium at 1440 pixels and 390×844. All six format/detail combinations mount seven frames; the local input experiment produces events, fails incomplete structure, passes the two expected constructs, and resets its trace. No network requests occurred during the typed edit, Run, second Run and Reset. Both routes fit the 390-pixel viewport without horizontal overflow. The predictive frame's illustration label remains visible in the minimal variant.

The replay's final frame and interface transition's initial frame were screenshot-compared with FFmpeg PSNR: identical pixels (infinite PSNR). The replay now includes the earlier failed run at 21–25%, a helpful Cosmo answer, the nursery edit, and the successful second run. The first two boundary endpoints use the same log enclosure opacity. Material uses self-hosted IBM Plex Mono to match the signal module.

Reported for root integration: density-specific content scores, precise leader positions on B annotations, and conservation of the opening/closing sheet during rough animatic handoffs. These are root-owned UI concerns; this module does not alter them.
