# Pass 9 — choose a direction

**A — Linear swap.** [Open A](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/research/lab/linear/a). This takes the local neutral study's measured composition and motion and replaces its content with David's headline, spring IDE, original line figures, synthetic session, TutorTrace groups and illustrative signal. It uses normal document scrolling, with no pinned scenes or custom transitions between sections. The desktop hero keeps the 64px type, 272px heading position, 526px product position and 1320×740 product frame; the chat keeps 480×559 and the issue cards keep 300×96 with 8px gaps. The original three-shot film schedule is retained with synthetic rows, Trio code and an illustrative cumulative-event chart. Content-count adaptations are explicit: four figure columns replace three, five fixed-width behavior lanes use a horizontal viewport beside the chat, and two signal columns replace five. These are direction prototypes based on the measured study, not a new claim that the study's filmed optics have become indistinguishable from Linear.

**B — Linear plus one idea.** [Open B](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/research/lab/linear/b). B shares A's page, styles and content. Its single added idea is that the twelve telemetry event elements themselves carry into their corresponding behavior slots. A four-corner projection preserves the source plane as those same nodes move, using the study's settle curve; reversing the scroll returns those nodes to the field. To keep those objects available, B holds the row shot instead of cutting to the subsequent code/chart shots. There is no scene pinning, session cursor, signal compression or other choreography from C. The bridge updates transforms and opacity; it does not animate element dimensions on every scroll frame.

**C — current adaptation.** [Open C](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/research/lab/linear). C is the prior adapted page at `863a154`, unchanged. Its route and every file under `public/linear/` remain byte-identical to that commit. It retains the pinned event sequence, conversation beat, session-level signal and closing applications so David can compare the fuller narrative against A and B. Its recordings and screenshots were captured again for this comparison without altering its code.

**D — dataset companion.** [Open D](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/research/lab/dataset). D uses the information order of the [RICO dataset page](https://www.interactionmining.org/archive/rico)—video and resources, abstract and paper, dataset, collection, representation, uses and downloads—in A's typography and visual system. Its video is the Version A full-page desktop recording. Paper, BibTeX and Dataset controls work. Content follows [David's UIST ’26 paper](https://doi.org/10.1145/3830398.3830712) and the [UIST repository release](https://github.com/divadbaroon/TutorTrace_dataset_and_benchmark/tree/uist). All 16 data files have individually labeled synthetic example records; all 44 non-hidden supporting files are linked with descriptions. The three-window taxonomy and preliminary classroom comparison are included; prediction AUROCs are omitted. The page distinguishes the paper's 1,386 AI interactions from the release table's total of 1,414, D4's raw-only status, D3 schema differences and stale Croissant metadata rather than merging conflicting scopes.

## Compare and watch

- [Scene-by-scene comparison](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/research/lab/linear/compare) — desktop/mobile switch, A/B/C screenshot rows, enlarged screenshots, full-page video players and a link to D.
- [New Figma page — desktop comparison and D](https://www.figma.com/design/ilLx8CF5WPV9LvHxwMDAEN?node-id=6-46).
- [New Figma page — 390px comparison and D](https://www.figma.com/design/ilLx8CF5WPV9LvHxwMDAEN?node-id=6-182).
- The prior Figma review board remains unchanged on its original page.

| Version | Desktop, 1440×900 | Mobile, 390×844 |
| --- | --- | --- |
| A | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/a-desktop.mp4) | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/a-mobile.mp4) |
| B | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/b-desktop.mp4) | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/b-mobile.mp4) |
| C | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/c-desktop.mp4) | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/c-mobile.mp4) |
| D | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/d-desktop.mp4) | [MP4](https://portfolio-git-scroll-story-davids-projects-c43ad748.vercel.app/direction/media/d-mobile.mp4) |

Vercel's existing sign-in protection remains enabled. Local equivalents are at `http://localhost:3018`, with the same paths. The comparison recordings contain only our pages; no Linear footage or neutral-recreation screenshots were published. Full desktop/mobile recordings also show the horizontally scrollable behavior board so all five groups can be inspected.

## Provenance and boundaries

The example source is the existing synthetic `revision01-export.json`; its `participant.test === true` flag is asserted before building examples. The public examples use the display ID `SYNTHETIC-S01`; raw participant identifiers, operation IDs, email fields and full exports are not copied. Aggregate paper findings are identified as publication findings. The dataset examples are separately labeled illustrations from the synthetic spring export, with unavailable labels left null. The spring IDE is identified as a demonstration, not the Playlist/Grade Book interface from the paper's four deployments.

The dataset inventory and CSV headers were verified at UIST repository commit `894ccf53e41eb5dc8a8efa0861b7bfd51db9809f`. Only file metadata, documentation, source code and CSV header lines were fetched; no real participant records were used. `refs/linear/direction/content-audit.json` records this check. The JSON code blocks are selected-field schema examples, not complete CSV rows; expandable sections show each CSV's actual columns. Supporting scripts and documentation are listed separately because they do not have participant records.

The homepage, default branch, original Phase A lab and final `/research` page are unchanged. Original reference clips, side-by-side studies and neutral-recreation code remain under ignored `refs/linear/`. The new public numerical baseline and original implementation are the authorized content-swap directions; the private neutral routes are not deployed.

## Validation

The production build passed with Node 22. The only build warning is the pre-existing, unrelated image warning in `SkyHome.jsx`. Chromium, Firefox and WebKit each passed A, B and D at 1440×900 and 390×844, in normal and reduced motion: 36/36 combinations. Checks cover runtime errors, asset responses, overflow, the exact desktop hero/chat/card dimensions, all five groups, 72 schematic dots, keyboard console tabs and zero running animations under reduced motion. B also passes strict DOM-identity and correct-slot checks in both scroll directions.

The comparison viewport switch and screenshot dialog, D’s BibTeX dialog, all eight MP4 endpoints and private-route 404s passed. All capture manifests report zero browser errors. Every MP4 was probed for H.264 video, expected viewport dimensions and nonzero duration. Screenshots and browser recordings are review evidence, not a frame-rate benchmark.

The new Figma page contains 54 labeled screenshots: 27 desktop and 27 mobile, arranged as six A/B/C scene rows followed by nine D sections. Both completed boards were visually checked after upload. The previous review page and board were not modified.

C’s route and assets pass `git diff --exit-code 863a154 -- app/research/lab/linear/page.js public/linear`; the homepage also has no diff. No file under `refs/linear/` is tracked. QA evidence is saved locally in `refs/linear/direction/qa.json`, `interaction-qa.json`, `recordings.json` and the per-version capture manifests.

## Direction decision

Compare the event-to-board interval first: it is the main difference between A and B. Then compare either with C's longer session narrative. D is a companion resource and does not depend on choosing a story direction. This pass does not select a winner or build the final page.
