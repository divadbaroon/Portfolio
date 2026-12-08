# Phase A2 — Linear motion observations

Observed 7 December 2026 in headed Chromium at 1440 × 900. References were recorded before implementation. These are measurements of rendered behavior, not copied implementation. No Linear artwork, media, SVG paths, code, logo or copy is used by the prototype.

## Capture protocol

The original six reference clips use the same drive: 1 second hold, 560 px of scrolling at 70 px/s over 8 seconds, 2 seconds hold. Scroll position is sampled in `refs/linear/measurements/`. Clips are 11 seconds; six stills are saved per clip at 0, 0.6, 1.8, 4.5, 7.5 and 10.8 seconds. Navigation and font/network delays are not animation durations. The load measurement was sampled separately at 50 ms intervals. Browser recording is 25 fps; this is not a 60 fps performance test.

The additional plan clip holds for 1 second, scrolls 1400px at 70px/s for 20 seconds, then holds for 2 seconds. The supplemental intake-action clip stays at scroll y2600 and records the public demo button for 8 seconds. Seven plan stills and the action states are saved alongside the original frames.

`refs/linear/` is gitignored and is not under `public/`. Its local review board is `refs/linear/index.html`. The capture script only reads text positions, bounding boxes, computed styles and animation timing. It does not extract reference assets or scripts.

## 01 · Interface — blur to focus

Reference: [Linear home](https://linear.app/), top of page. Clip `refs/linear/reference/01-interface.mp4`; stills `refs/linear/frames/01-interface/1.png` through `6.png`.

- Computed headline spans start at **blur(10px), opacity 0** and end at **blur(0px), opacity 1**. In the sampled navigation the first span begins around 0.95 s and settles around 2.00 s: a fitted **1,002 ms of animation** (implemented as 1,000ms), with the next line about **100 ms behind**. The first 950 ms includes page startup and must not be confused with animation time.
- At 1.25 s the first span is approximately 50% opaque / 5px blur; at 1.55 s it is 88% / 1.19px blur. The curve has a short acceleration and a long deceleration. `ease` / cubic-bezier(.25,.1,.25,1) fits 20 sampled opacity values with RMS error 0.00214. The same spans rise **24.8→0px**; blur and translation follow the opacity curve. These are computed output measurements, not extracted keyframes.
- Product UI resolves after the heading. A final inspection of the actual UI layers found **no computed UI blur**. The frame fades in over ~600ms with easeOutQuad, and the main view begins ~1100ms later with a **1500ms cubic-bezier(.42,0,.58,1)** opacity fade. An earlier 2px visual guess was incorrect. The view is 1072×704 inside a 1320×720 frame. The reference also has much darker edge masking than David's light task/chat UI should have.
- Computed h1: 64px / 64px, weight 510, letter spacing −1.408px. Background rgb(8,9,10); main text rgb(247,248,248). Header remains fixed. Headline/illustration subsequently move with normal page scroll; no pinned scroll-driven blur.
- Rebuild target: 10→0px blur, 24.8→0px rise, 1s, 100ms line stagger, slightly later UI. Real spring IDE, readable white task/chat panels, no reference composition or product UI.

## 02 · How it works — manual plates

Reference: [Linear home](https://linear.app/), “A new species of product tool.” Clip `refs/linear/reference/02-figures.mp4`; six stills in `refs/linear/frames/02-figures/`. Scroll **1320→1880px**.

- The plate illustrations are about 265×262, 304×281 and 272×267px at this viewport. The main forms stay still while the page moves. Small internal elements move subtly; this is not a large exploding diagram scrubbed over several screens.
- Computed fine strokes: **0.5px** in rgb(208,214,224), rgb(62,62,68), and rgb(98,102,109); selected edges use 1px. Foreground is intentionally sparse. Figure numbers and descriptions are already present when the figures arrive; labels do not fly in independently.
- Section heading 48px / 48px. Body descriptions about 15px / 24px; small mono figure numbers about 12px. A measured nested perspective is 1000px, but the large line drawings themselves are SVG geometry. Their apparent projection is near a 30° isometric axis; that is an estimate, not a CSS rotation.
- Rebuild target: four original drawings, same restrained stroke hierarchy and stable labels. Interface, event rails, five behavior bins and a session mark. Keep the main figures still. Only small internal grid points cycle over 2800ms. Nested small-grid transform decomposes to approximately Rx60°, Ry3°, Rz43°, scale .85; it does not describe the main SVGs.

## 03 · Telemetry — perspective rows and the second diagram

References: [Linear build](https://linear.app/build), opening and the Git diagram. Clips `refs/linear/reference/03-telemetry.mp4` (0→560px) and `03b-diagram.mp4` (6250→6810px); six stills for each in the corresponding `frames/` folders.

- The opening is a **video**, 1440×772px in this viewport. There is no CSS perspective matrix for those rows. It is not defensible to report its exact 3D camera settings from DevTools. The field drifts while the page scrolls normally; foreground heading stays visually stable within that composition, not pinned to the viewport.
- The native video lasts **13,583.333ms**. Rows occupy approximately 0–3.15s, a code plane 3.15–9.7s, and a chart the rest. Earlier −17° row-plane estimates conflated the code shot with the opening. Opening pill baselines are nearly horizontal; code baselines project near −19°. Camera settings in the local study are reconstructed estimates; they are not source camera parameters. The video transitions run independently of scroll.
- Build heading computed 72px. The field is darker than the heading; only the nearer rows carry readable detail. Our event names must remain legible, so this contrast cannot be copied literally.
- The second diagram currently occurs in the Git section, around document y6641, rather than at the bottom of the current page. Two separated slabs, approximately 400×463px overall, remain still. Fine vertical connectors and small moving directional marks explain the connection. Computed directional-mark cycle is 2500ms; dashed line cycle 1000ms, both linear. Labels stay fixed beside it. Stroke appearance is about 0.5–1px; muted mono labels around 12px. Recreate the idea of connected layers with original IDE/event geometry, never its symbols or shapes.
- Rebuild target: one timestamped synthetic session, no duplicated infinite rows, with the exact same event nodes continuing into scene 4. Perspective moves are an approximation to media, not a claim of a measured ±10% camera match.

## 04 · Behaviors — conversation feeding a board

Reference: [Linear home](https://linear.app/), “Intake and integrations.” Clip `refs/linear/reference/04-behaviors.mp4`; six stills in `refs/linear/frames/04-behaviors/`. Scroll **2490→3050px**.

- Computed conversation panel **480×559px**, issue cards **300×96px**, vertical card pitch **104px** (8px gaps). The board is a broad stationary field; a conversation is laid over its left edge. The right edge falls out of attention, but it is not a slide carousel.
- The −24px chat and −120px board transforms are **static placement**, not entry travel. The original 800ms cubic-bezier(.22,1,.36,1) measurement belongs to the **SendButtonGroup**, not a panel/card entrance. The other button phase is 160ms cubic-bezier(.25,.46,.45,.94). Caret cycle is 1250ms.
- Clicking the public demo sends its simulated request. At approximately **3000ms**, two new board items appear in their final column, displacing existing cards. Their highlight fades over **1200ms ease-out**. The sampled cards do not fly across from the chat. `reference/04b-intake-action.mp4`, `measurements/intake-action.json` and the action stills document the interaction.
- Strokes/borders are approximately 1px; muted icons use 1.5px. No large perspective rotation. Headings and lane labels remain stable; the action is in the conversation and its handoff.
- Rebuild target: Cosmo thread on the left and five TutorTrace groups on the right; 96px card height / 8px gaps. Cards will be narrower to fit five required behavior names. Preserve all event IDs from telemetry. Thinking is an inference, not direct observation. The selected export excerpt has no demonstrated failed-run/debug cycle: the Debugging lane should say so rather than fabricate one.

## 05 · Signal — points settling into columns

Reference: [Linear home](https://linear.app/), “Planning and monitoring.” Clip `refs/linear/reference/05-signal.mp4`; six stills in `refs/linear/frames/05-signal/`. Scroll **3720→4280px**.

- Plot measured **825×400px**, point diameter **7px**. The chart panel is in front of a quiet set of timeline lanes. Axes/labels/lanes stay still; points resolve in successive columns.
- Visible point animation timing: **420ms per point**, **2ms incremental delays** within each column, **40ms column stagger**, scale **.4→1** and opacity **0→1**, without translation. Although effect timing reports linear, 26 rendered samples fit **cubic-bezier(.25,.46,.45,.94)** with RMS opacity error 0.00000044: easing is baked into the effect. By ~600ms the first sampled dots are settled. There is no evidence that every dot continuously travels across the whole chart as a direct function of scroll.
- Horizontal grid rules appear ~80px apart. Reference point color is cyan with low-opacity gray/orange/red guides. We will use grayscale and one tracked white session marker, avoiding Linear's chart design and color coding.
- Rebuild target: stable backdrop, 7px points, ~420ms settling with small stagger. The explicit two labels in the brief and “Illustrative. No study results are shown here.” remain visible throughout. The other marks are schematic context, not study participants or an empirical distribution. The tracked session must come from the prior behavior sequence.

## Continuity decisions before implementation

Use the starter's six beats, not its fabricated count/accuracy claims, fabricated event types, answer-withholding language or duplicated event list. Preserve its substantive Trio task and the supplied setup correction. Use one canonical, abbreviated synthetic event excerpt for both rows and board. A persistent S01 mark connects the IDE, figure plates, events, grouping, signal and applications. Grouped event marks converge into that session mark before it becomes an application prompt. The follow-up makes the plan opening mandatory for the local recreation. Its use in the adapted story remains optional; the five required moments already form the sequence.

Match measurable load/reveal durations and stroke/point/card geometry to roughly 10%. The reference is largely normal-scroll plus entry animation. The additional persistent-node row→board and behavior→signal handoffs are necessary for this research story; report their differences rather than pretending they were measured in Linear.

## 06 · Plan opening — object field to screens

Reference: [Linear plan](https://linear.app/plan). Clip `refs/linear/reference/06-plan.mp4`, seven stills in `frames/06-plan/`, paused-camera observations in `frames/plan-camera-0.png` through `7.png`.

- Native 1920×1080 video rendered at 1440×772; duration **12,583.333ms**. Object field approximately 0–4.55s, planning screen thereafter. The media runs on time, not scroll position.
- Field axes project around +25°; the planning screen projects around −18°. Both drift slowly. Camera reconstruction uses original live DOM and neutral marks, not extracted media. Perspective/depth-of-field remains a visual fit, not an exact recovered camera.
- Hero label at y536, heading at y572 with 72px type / 72px leading; first border at y844. Subsequent heading y973 and framed UI at y1223.9. Scroll is normal; field, heading and following screen move together.
- Local study includes this full composition. The adapted page uses its continuous field-to-view principle for the close, while retaining the tracked S01 identity and David's three applications.

## Measurement corrections during the local study

The direct samples supersede first-pass guesses: headline rises 24.8px (not 0 or 8); its fitted duration is ~1000ms (not 1050); main figures are static; the 800ms intake effect belongs to a button; dots scale in place with easeOutQuad, not linear travel; Git chevrons cycle in 2500ms. All original evidence and earlier prototype passes are retained. Exact neutral layout is confined to the follow-up's local-only study.

## Final camera calibration

The stationary recordings in `refs/linear/camera/` were analyzed with optical flow and robust projective fits. The local Build and Plan shots now follow measured numerical homographies, not the initial linear drift guesses. The adapted telemetry imports the same measured row trajectory. Median frame-pair fit residuals range from .137px to .449px; this is a motion-estimation metric, not a pixel-equivalence claim. See MOTION-STUDY.md for the method and remaining optical differences. Plan uses 63 measured mark centers, with new neutral ellipses.
