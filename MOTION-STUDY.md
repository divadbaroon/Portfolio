# Linear · local neutral motion study

The local recreation covers all six requested sections, plus the Build diagram and the interactive chat action. Five complete comparison passes are retained (1, 2, 3, 4 and 7), plus focused camera, field and UI corrections. The adapted page is a separate implementation at `/research/lab/linear`.

Start with the [private review board](refs/linear/index.html), or open it at **http://127.0.0.1:3021/refs/linear/index.html** while the local server is running. The [neutral study](refs/linear/recreation/index.html) has a section selector and replay control. Nothing in `refs/linear/` is tracked or served by Next.js.

## What the comparisons establish

The headline, stationary figure treatment, card geometry, chat response delay, dot easing/stagger and diagram travel are based on rendered measurements. The Build and Plan hero references are native video. Their shot lengths and projective trajectories are measured from recorded frames. The neutral geometry, focal blur and fine optical appearance are reconstructed. **I cannot certify those two filmed scenes as visually indistinguishable.** Their remaining optical differences are visible in the clips. Neutral artwork also intentionally differs from the original illustrations.

The later, direct measurements supersede initial estimates in the first adapted passes. In particular: the headline rises 24.8px; the 800ms intake effect belongs to a button, not the board; the dots scale in place with a nonlinear curve; the chevrons translate rather than pulse.

## Measured baseline

Observed 7–8 December 2026 in real headed Chromium, 1440×900. The original six clips hold for 1s, scroll 560px at 70px/s, then hold for 2s. Plan scrolls 1400px at the same speed in a 23s clip. The chat action is an 8s stationary interaction with the public demonstration. Reference captures and 5–8 stills per section were saved before rebuilding the corresponding section.

| Section | Measurements carried into the study | Remaining difference |
|---|---|---|
| Blur to focus | 1000ms; 10→0px blur; 24.8→0px rise; 100ms line stagger; cubic-bezier(.25,.1,.25,1). 64px headline, fixed 73px header. | Neutral UI content; The frame and contents use separate measured fades; the UI has no computed blur. Network startup is not part of the motion duration. |
| Manual figures | Static main geometry and labels; .5px hairlines / selected 1px strokes; 48px heading; 2800ms micro cycle. Section and plate positions match the measured desktop composition. | Original line solids replace proprietary drawings. Small internal point travel is estimated. |
| Build rows | 13,583.333ms loop; shots change around 3150ms and 9700ms. Media frame 1440×772. Near-horizontal opening rows; a separately tilted code shot. | CSS perspective 1600px and Rx48°, Ry−12°, Rz−2° establish the neutral pose. Measured homographies supply the changing projection; these are not recovered physical camera metadata. Original video has richer optical blur and local camera changes. |
| Build diagram | 400×463 frame; two static slabs; .5px lines; chevrons travel 48px / 2500ms linearly; dash cycle 8px / 1000ms. | Original neutral slabs and generic annotations; no logos. Source dashed isometric edges use a 6px cycle, vertical edges 8px. |
| Chat / board | Chat 480×559, cards 300×96, 8px gaps. Static chat/board offsets. Button 160ms easeOutQuad; two additions at 3000ms; highlight 1200ms ease-out. | Generic message lengths were adjusted to match scroll displacement. Browser-native smooth scrolling may differ slightly from the source's internal message scroll. |
| Dot columns | 7px points; scale .4→1 and opacity 0→1; 420ms; cubic-bezier(.25,.46,.45,.94); 2ms per point and 40ms per column. 825×400 plot, 165px column pitch, 80px guide pitch. | Own seeded neutral point distribution and gray guides. No copied coordinates or chart artwork. |
| Plan opening | 12,583.333ms loop; field→screen around 4550ms; 1440×772 media frame; 1400px normal scroll. | Live DOM substitutes for film. Frame-tracked projective movement and 63 measured mark positions replace the initial guessed field. Depth of field remains approximate. |

The headline fit uses 20 opacity samples: fitted duration 1002ms, RMS error .00214. The dot fit uses 26 samples: RMS error .00000044. Computed animation timing alone said “linear”; the output samples exposed the baked easing. Evidence is in `refs/linear/measurements/curve-fits.json`, `planning-fine.json`, `01-interface.json`, `intake-action.json`, and `chevron-properties.json`. The reference notes explain the measurements in more detail: [REFERENCE-NOTES.md](REFERENCE-NOTES.md).

## Clips and iteration

Each comparison has the reference on the left, recreation on the right. Earlier passes and source snapshots remain in `refs/linear/recreation/passes/pass-N/`.

| Section | Latest side-by-side MP4 | Earlier passes |
|---|---|---|
| Blur | [Pass 8](refs/linear/recreation/passes/pass-8/01-interface-side-by-side.mp4) | 1, 2, 3 |
| Figures | [Pass 7](refs/linear/recreation/passes/pass-7/02-figures-side-by-side.mp4) | 1, 2, 3 |
| Rows | [Pass 7](refs/linear/recreation/passes/pass-7/03-telemetry-side-by-side.mp4) | 1, 2, 3, 4 |
| Diagram | [Pass 7](refs/linear/recreation/passes/pass-7/03b-diagram-side-by-side.mp4) | 1, 2, 3 |
| Chat / board | [Pass 7](refs/linear/recreation/passes/pass-7/04-behaviors-side-by-side.mp4) | 1, 2, 3 |
| Chat action | [Pass 7](refs/linear/recreation/passes/pass-7/04b-intake-action-side-by-side.mp4) | 1, 2, 3 |
| Dots | [Pass 7](refs/linear/recreation/passes/pass-7/05-signal-side-by-side.mp4) | 1, 2, 3 |
| Plan field | [Pass 8](refs/linear/recreation/passes/pass-8/06-plan-side-by-side.mp4) | 1, 2, 3 |

- Pass 1 established the neutral baseline and exposed incorrect vertical placement, missing headline rise and loose camera framing.
- Pass 2 corrected those dimensions, reduced film contrast and applied the measured response/dot timing.
- Pass 3 corrected the third figure, overlapping hero UI, chevron translation and row framing.
- Pass 4 fixed bounded scatter placement, chat reply height, board edge fading and field-object orientation.
- Pass 5 corrected the rows’ drift direction. Pass 6 replaced guessed film drift with tracked projective trajectories.
- Pass 7 transferred those trajectories, measured the Plan mark positions and corrected the staged UI fade. Pass 8 finishes the neutral field ellipse orientation and exact UI frame height.

No reference clip is edited to disguise a difference. The same scroll drive is used on both halves. Recordings are 25fps; frame cadence is tested separately on the adapted page.

## Transfer into David's page

Only motion values and original interpolation math are public, in [motion.js](public/linear/motion.js) and [camera-motion.js](public/linear/camera-motion.js). Local 1:1 layout and geometry remain in the ignored recreation directory. The adapted page uses the measured headline resolve, static figures, fitted row pose/drift, chat rhythm, card height/gap, 48px chevrons, and scale/stagger/easing for the dots.

The adapted row→group move is an additional persistent-object bridge. Its 800ms settle uses the measured button curve; it is not described as a reference card flight. The same twelve event elements survive that move. The optional Plan film remains a local comparison, rather than adding an unrelated planning interface to David's story.

## Local access and isolation

Run from the repository root if the existing server is no longer running:

```sh
python3 -m http.server 3021 --bind 127.0.0.1 --directory .
```

Open `/refs/linear/index.html` on that local server. Direct `file:` loading of the recreation does not support its JavaScript modules. To reproduce a comparison, run `node refs/linear/recreation/capture.mjs 4`; use a new pass number to preserve previous evidence. Playwright and ffmpeg are required. The script records the browser, never downloads reference media.

`refs/.gitignore` excludes the whole directory. The public route has no reference files or study selector. `/refs/linear/...` returns 404 on the production Next.js server. The homepage, default branch and Phase A lab are unchanged.

## Final frame-tracking calibration

Additional stationary browser recordings live in `refs/linear/camera/`. Feature tracking and robust projective fits measure rendered movement without copying source assets or code. The analysis follows the documented [OpenCV optical-flow method](https://docs.opencv.org/4.x/d4/dee/tutorial_optical_flow.html) and [homography estimation](https://docs.opencv.org/4.x/d1/de0/tutorial_py_feature_homography.html). No implementation from Linear is inspected or extracted.

Median frame-pair reprojection residuals are 0.137px for Build rows, 0.149px for its code shot, 0.449px for its chart, 0.289px for the Plan field and 0.355px for its screen. These measure the fit to reference movement, **not full-image equivalence between the neutral recreation and the reference**. Source measurements and numerical matrices are retained in `camera/*-flow.json`. The field's bounding ellipses are measurements of rendered positions; all visible gray marks are newly constructed DOM elements.

The final UI measurement (`measurements/ui-final.json` and `ui-fit.json`) replaces the early 2px blur guess. The outer frame fades over ~600ms with easeOutQuad. The main view starts ~1100ms later and fades over 1500ms with cubic-bezier(.42,0,.58,1); fitted RMS opacity error .00544 over 30 samples. There is no computed UI blur. The headline retains its separately measured 10px resolve and 24.8px rise.
