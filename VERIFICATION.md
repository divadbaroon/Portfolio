# Phase A verification

## Scope

Twenty isolated transition studies, three content formats with seven beats and two detail levels each, and three rough one-minute animatics. New routes live under `/research/lab`. The existing homepage, root layout, global CSS and default branch are unchanged. There is no final `/research` page.

## Motion and browser checks

`scripts/lab-qa.mjs` ran every transition in Playwright Chromium, Firefox and WebKit at 1280 × 900. All 60 browser/study combinations preserved twelve evidence objects, produced finite transforms, and restored identical evidence styles and node identities after forward/reverse scrubbing. No JavaScript errors were reported.

Each study also received a 120-interval animation-frame sample:

| Browser engine | Median frame interval across studies | Worst study p95 interval | Worst study p95 render work | Intervals over 25 ms |
|---|---:|---:|---:|---:|
| Chromium | 8.3 ms | 10.4 ms | 0.3 ms | 0 |
| Firefox | 8.34 ms | 10.14 ms | 1.0 ms | 0 |
| WebKit | 17.0 ms | 18.0 ms | 1.0 ms | 0 |

These are local headless scheduling and JavaScript measurements, not a universal GPU/60fps guarantee. Chromium and Firefox scheduled above 60 Hz; WebKit was approximately 60 Hz. Safari's engine was tested through WebKit, not the Safari app UI. Real-device GPU paint, low-power modes and touch-scroll polish remain Phase B work. The review scores therefore give smoothness 4/5.

The transition renderers animate only `transform` and `opacity`. Shapes have fixed base dimensions and scale into place. There is no animated clipping path, blur, filter, layout dimension, spring or randomness. The IDE replay changes text to simulate typing, as permitted by the brief. Offscreen gallery cards relinquish `will-change`; only explicit playback or scroll/scrub drives a transition.

## Visual and semantic review

- Inspected source, quarter, midpoint, three-quarter and destination frames; reviewed application midpoints after delaying copy until the cards separate.
- The replay endpoint and first transition source were compared at 1000 × 600 and matched pixel for pixel. Event rows and behavior bands use common endpoint geometry across their boundaries. The signal mosaic is the same 24 × 24 representation before and after the prediction/application handoff.
- The animatics' opening uses the actual IDE as the front sheet, which transforms into the replay plane. The closing application scene becomes a sheet in the returning stack. Modules remain separate renderers with matched semantic lineage; these are deliberately rough edits.
- Preserved the white task and Cosmo panels inside the dark IDE. Normalized mono type across modules. Self-hosted the font assets.
- Retained the study-status annotation in minimal mode. Kept pauses unclassified and hypothetical learning signals free of invented probabilities or accuracy figures.

## Content and mobile checks

All 42 minimal/rich content variants render seven frames per format without JavaScript errors. All four route types return HTTP 200 and have exactly 390px document width at 390 × 844: gallery, content, animatics and an isolated study. There is no horizontal page overflow. The rich miniature IDE is not yet a separately composed mobile final page; pinch/isolated inspection is available, and a true mobile composition belongs to Phase B.

The hands-on experiment passed typing → incomplete structure check → completed structure check → reset. No network requests occurred during input, Run or reset; reset left zero event rows. The demo checks text structure and explicitly does not execute Python or infer learning.

Reduced-motion mode turns the Play control into endpoint changes rather than time playback. Scroll likewise uses discrete endpoints. Manual range scrubbing remains available for review.

## Build and recordings

`npm run lint` and the Next production build pass. The only lint warning is the pre-existing `<img>` warning in the unchanged homepage component. The repo's dependency versions are unchanged.

`scripts/record-lab.mjs` records the actual browser renderer and converts the native capture cadence to H.264 MP4 with `yuv420p` and fast-start metadata. It does not manufacture a 60fps claim by duplicating frames. Each transition recording includes a source hold, forward motion, destination hold and reverse motion. The three animatics play their full 60-second sequence. Recordings are visual review artifacts, not performance traces.

Raw test results: `evidence/qa-results.json`. Recording manifests: `evidence/recordings-studies.json` and `evidence/recordings-animatics.json`. Reference capture methods and limitations are documented separately in `refs/README.md`.

## Recording review

Inspected four sampled frames from every prototype recording (source, moving midpoint, destination and reverse motion). The final recording pass caught an over-opaque source highlight in the block relay; corrected its opacity to match the common IDE source and re-recorded it. The large cursor-dive crop and the corridor's extra eye travel remain intentional breadth experiments, with lower shortlist scores. Video contact sheets are in `evidence/video-review/`.
