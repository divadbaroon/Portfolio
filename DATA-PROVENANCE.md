# Data and interpretation

The source vocabulary was read from the explicitly synthetic test export supplied in the brief:

`/Users/divadbaroon/Projects/Vizpi/spring-evidence/overnight-2026-12-06/archive/exports/revision01-export.json`

The exported participant is marked `test: true`. The app contains **no copy of that participant object, identity, email, session IDs, raw event export or study answers**. Only the public task's Trio constructs and an allowlisted event vocabulary were used.

## Curated trace

`public/lab/modules/primitives.js` defines twelve illustrative actions, with relative timestamps and stable IDs e0–e11. This is a composed, readable demonstration rather than a verbatim replay of an exported participant. Event types are exact names seen in the supplied export:

`KEYSTROKE`, `CODE_TYPE`, `RUN_REQUEST`, `RUN_RESULT`, `CHAT_QUERY`, `CHAT_RESPONSE`, `CODE_PASTE`, `TEST_CASE_RESULT`, `WINDOW_BLUR`.

The real schema includes `timestamp`, `type`, `stepId` and `payload`. The lab only displays the event type, relative time and short synthetic detail. Example result fields such as `exitCode` and `passed_count` follow the real schema.

The task is Homework 1: Trio concurrent execution. The code includes `timer`, `delayed_hello`, `trio.sleep`, `trio.open_nursery`, `nursery.start_soon` and `trio.move_on_after(2.5)`. The setup copy is exactly the brief's corrected line. The replay performs a first incomplete run, asks what a nursery waits for, edits the nursery, runs again and shows four checks passing. It is a visual simulation, not a Python execution service.

Behavior groupings are illustrative. The rich behavior key frame counts the curated stream: two CODE_TYPE events before the question; two RUN_REQUEST events; two code edits (one typed, one pasted) after the answer; three typed edit events to one pasted edit event. **This is an event-count ratio, not a character ratio or a measured learning result.** A window-blur mark remains unclassified; thinking cannot be inferred from it alone.

## Prediction and applications

The signal has no fitted model, probability, accuracy, real cohort, validation result or threshold behind it. It is marked **What the spring study tests · illustrative**. The later exam without AI is a planned check, not a reported outcome.

The applications are sketches: Sophia invites an explanation, the instructor can review evidence while work is in progress, and the student can reflect on their pattern. They do not force a student to explain, gate answers or impose a penalty.

## Hands-on format

Typing and pasting produce in-memory CODE_TYPE / CODE_PASTE events. Run produces RUN_REQUEST / RUN_RESULT for a transparent two-construct string check. It does not execute Python or estimate learning. The interaction calls no network API and writes no localStorage, sessionStorage, cookie, IndexedDB or file. Reset empties the trace; refreshing or closing the page clears it. Static assets and self-hosted fonts load normally before interaction.

## Assets

The student IDE is reconstructed with HTML/CSS. Supplied screenshots are used for visual reference, not embedded in the public page. Third-party reference screenshots and recordings remain under `refs/`, outside the Next app and `public/`. Inter and IBM Plex Mono were fetched from Google Fonts; Newsreader comes from the repository's existing Fontsource package. No third-party product images, logos or videos are used in the public specimens.
