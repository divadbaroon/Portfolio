# Phase A2 content provenance

The six-scene structure and initial Trio content come from the supplied `scroll-story-brief/linear-prototype.html`. Layout/motion were rebuilt after the reference study. The spring environment drawing is HTML/CSS, checked against `scroll-story-brief/figma-homework-ide.png`; its white task/chat panels, dark editor/rail/console and corrected setup line are retained.

The only event source is the synthetic test export at `/Users/divadbaroon/Projects/Vizpi/spring-evidence/overnight-2026-12-06/archive/exports/revision01-export.json`. The file identifies the participant as a test participant. No participant UUID, name, email, registration, questionnaire, or real participant data is included in the public prototype. Display ID `S01` and local event IDs are invented. Elapsed times are relative to the beginning of the export's Homework 1 step; this is a 12-event excerpt, not a full replay.

| Display ID | Export seq | Type | Elapsed | Abbreviation |
|---|---:|---|---|---|
| E01 | 2052 | PANEL_SCROLL | 00:00.032 | description, top 0 |
| E02 | 2062 | EDITOR_SELECTION | 00:00.039 | caret, anchor 0 |
| E03 | 2136 | FOCUS_CHANGE | 00:19.579 | target chat-input |
| E04 | 2144 | CHAT_TYPE | 00:19.597 | composing the question |
| E05 | 2315 | CHAT_QUERY | 00:19.793 | What does a Trio nursery wait for? |
| E06 | 2626 | CHAT_RESPONSE | 00:22.262 | paraphrased response: children finish or cancel |
| E07 | 2651 | FOCUS_CHANGE | 00:28.920 | target editor |
| E08 | 2660 | CODE_TYPE | 00:28.958 | timer and delayed_hello implementation |
| E09 | 2678 | EDITOR_SELECTION | 00:28.961 | caret, anchor 141 |
| E10 | 2756 | RUN_REQUEST | 00:37.088 | submitted Trio code |
| E11 | 4125 | RUN_RESULT | 00:49.528 | exit 0; execution duration 2598ms |
| E12 | 4283 | TEST_CASE_RESULT | 00:49.535 | 4 of 4 tests passed |

`public/linear/story.js` contains one canonical event array. It creates exactly 12 event DOM nodes once. Those nodes are transformed from rows into groups and then compressed; there is no second hand-authored board dataset. The visible chat is explanatory context referring to E05/E06. The sequence summary is generated from the same IDs. The counts in the IDE and student view describe this excerpt (one question, one run, four passing tests), not a study outcome.

The behavior assignment is an **illustrative grouping**, not execution of TutorTrace or validation of its classifier. Thinking has two interaction events; this does not establish cognition. Implementing has three; Testing has three; Seeking help has four. Debugging has zero because this excerpt contains no evidenced debugging episode. This limitation is visible beside the board.

The 72 surrounding signal marks are deterministic schematic context, balanced between two columns. They are not exported sessions, study participants, a cohort size, a threshold or a measured distribution. The S01 marker is placed illustratively in the first column because this excerpt proceeds from a question to an edit and a run. No learning prediction is claimed. The prescribed “Illustrative. No study results are shown here.” label remains visible, with a reminder that passing tests does not establish understanding.

The closing oral question is a proposed application, not a study result. The later no-AI task is described as the needed verification, not completed validation.

Removed from the supplied starter: an unsupported event count, exact replay claim, 87% accuracy claim, invented event type names, fabricated failed tests, answer-withholding copy, duplicated telemetry rows, invented six-run/two-question student counts, and an unqualified statement that behavior labels need no human interpretation.
