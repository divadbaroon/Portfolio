# Phase A2 · David's research story

## Look at these first

1. Reload the [adapted preview](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/research/lab/linear): the headline resolves into the spring IDE, with the corrected Trio setup, Cosmo, tests, output and terminal.
2. Follow **E05 → E08 → E12** from the perspective rows into the behavior groups. Those are the same DOM elements and the same synthetic source events.
3. Follow **S01** into the two illustrative signal columns and the oral-check application. The page makes no study-result or learning-score claim.
4. Open the [local reference and comparison board](refs/linear/index.html). The neutral 1:1 study has five complete passes plus focused camera, field and UI corrections. The filmed Build and Plan camera reconstructions still have optical differences; see [MOTION-STUDY.md](MOTION-STUDY.md).

The adapted route is `/research/lab/linear` on `scroll-story`. It remains a lab prototype. The homepage, default branch, original Phase A lab and final `/research` page are unchanged. Vercel's existing preview access protection is retained.

## What was built

The supplied `linear-prototype.html` provided the six-beat structure and task context. Its motion and presentation were rebuilt after studying the references. Unsupported counts, invented event types, failed-test episodes, answer-withholding copy and an accuracy claim were removed. [LINEAR-CONTENT.md](LINEAR-CONTENT.md) maps every visible event to the synthetic export.

The follow-up added a separate neutral reconstruction under ignored `refs/linear/recreation/`. It is served only by a local loopback server, never by the preview. Only measured values and original interpolation math were promoted into [motion.js](public/linear/motion.js) and [camera-motion.js](public/linear/camera-motion.js). Reference footage, local layouts and neutral-recreation code are excluded from Git.

## Scene comparison

All latest adapted clips are pass 8. Each has the reference on the left and David's page on the right, at 1440×900 and the same 70px/s scroll speed. Passes 1–8 are retained in `refs/linear/passes/pass-N/`, including source snapshots and reviews. The first three precede the neutral-study follow-up; passes 4–8 apply and refine its baseline.

| Scene | What matches | What differs and why | Latest comparison |
|---|---|---|---|
| Interface | 1000ms headline, 10px blur, 24.8px rise, 100ms line stagger, cubic-bezier(.25,.1,.25,1). 600ms frame fade followed by the measured 1500ms ease-in-out UI fade. | David's own hierarchy and a readable light task/chat pane. The UI fades without computed blur; both its content fade and the headline have numerical fits. | [Interface MP4](refs/linear/passes/pass-8/01-interface-side-by-side.mp4) |
| How it works | Stationary main figures and labels, .5px hairlines, sparse 2800ms internal movement. | Four original drawings for Interface, Telemetry, Behaviors and Signal replace the reference's three illustrations. | [Figures MP4](refs/linear/passes/pass-8/02-figures-side-by-side.mp4) |
| Telemetry | Calibrated 1600px perspective, Rx48° / Ry−12° / Rz−2° neutral pose, and the measured projective row trajectory. Connected-layer chevrons travel 48px / 2500ms. | The reference is film. The motion trajectory is frame-tracked; the physical camera and optical appearance are not recovered. Twelve live event rows stay readable and survive the handoff. The reference's code/chart shots would break this event sequence and are confined to the local neutral study. | [Telemetry MP4](refs/linear/passes/pass-8/03-telemetry-side-by-side.mp4) |
| Behaviors | Stable thread/board, 96px cards, 8px gaps, three-second response beat, 1200ms highlight. | Five narrower lanes fit TutorTrace. Rows move into lanes as persistent objects; that extra 800ms bridge uses the measured button-settle curve, not a claimed reference card-flight animation. Mobile lays out groups vertically. | [Behaviors MP4](refs/linear/passes/pass-8/04-behaviors-side-by-side.mp4) |
| Signal | Stationary backdrop; 7px dots scale .4→1 over 420ms with cubic-bezier(.25,.46,.45,.94), 2ms point stagger and 40ms column stagger. | Two required columns replace the reference chart. The 72 background marks are balanced schematic context, not a cohort or empirical distribution. S01 remains identifiable. | [Signal MP4](refs/linear/passes/pass-8/05-signal-side-by-side.mp4) |
| Close | The same S01 mark leads to the oral check, followed by instructor and student views. | An original continuity bridge. The Plan film is fully studied locally; inserting a literal planning screen would add a detour to this story. | [Desktop full story](refs/linear/full-page/desktop.mp4) |

The reference clips, stills, scroll ranges, measured colors/type/strokes and timing corrections are documented in [REFERENCE-NOTES.md](REFERENCE-NOTES.md). The local study report links each recreation comparison, including the separate diagram and chat action.

## Continuity and content

One canonical array creates twelve event elements once. Those exact nodes move from rows to groups and converge into the tracked session. IDs and order within each group remain stable. The page does not dissolve into a separately authored board. The persistent S01 marker connects the IDE, figure overview, telemetry, interpretation, signal and application.

The selected excerpt has two Thinking events, three Implementing, three Testing, zero Debugging and four Seeking help. Thinking is explicitly an inference; the empty Debugging group is explained. The question, edit, successful run and four passing tests are from the synthetic source. No real participant identifiers are published. A later task without AI remains the needed check of understanding.

The three-second wait is deliberate. During it, unsorted rows hold below the behavior heading; then the same elements settle into the groups. Fast scrolling resolves to the appropriate end state. Reduced motion exposes a readable telemetry table and all final groups, with no active animations.

## Recordings and checks

- [Desktop end-to-end animatic](refs/linear/full-page/desktop.mp4)
- [390px mobile end-to-end animatic](refs/linear/full-page/mobile.mp4)
- [Local board: references, recreation passes, adapted passes and both animatics](refs/linear/index.html)

Production build passed with Node 22. The existing unrelated `SkyHome.jsx` image warning remains. Chromium, Firefox and WebKit passed desktop 1440×900 and mobile 390×844 checks, both normal and reduced motion: twelve combinations. The final reduced-motion table spacing was checked again in all three engines.

Checks cover runtime errors, horizontal overflow, local asset loading, twelve identical event nodes before/after the sequence, five groups, synthetic labels, setup text, keyboard-operated console tabs, and no running animation under reduced motion. The RUN control replays the synthetic 2598ms output; it does not execute visitor code.

A separate 12-second headed Chromium scroll sample measures frame cadence and long tasks on this host; it is not a guarantee on other hardware. Frame-cadence measurements are saved in `refs/linear/qa/performance.json`. Browser MP4s are 25fps evidence, not performance measurements. On the local production server, the route and its assets return 200; reference/recreation paths return 404 through Next.js. Only the separate loopback review server can open the private evidence.

## Shortlist and review questions

The strongest transfers are the focus reveal, stationary line figures, chat/board rhythm and dot reveal. Keep the live event field because it supports the same-object handoff; its optical rendering remains the least exact reference match, although its movement is now measured. Keep the three closing formats as concrete uses of the same evidence: oral question, instructor trace and student reflection.

For David's review, without blocking this preview:

- Does the three-second conversation beat give enough time to connect the question to the later edit and run?
- Does the tracked S01 handoff stay clear when the twelve events collapse into a session-level signal?
- Which closing application should lead the eventual page: oral check, instructor evidence or student reflection?

The local 1:1 comparison is a separate fidelity deliverable; it should not be mistaken for a completed, indistinguishable recreation of the two filmed hero scenes. No final page has been built.
