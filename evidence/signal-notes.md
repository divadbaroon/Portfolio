# Signal transition review

Implemented in `public/lab/modules/signal.js` with scoped `signal.css`. These are isolated Phase A experiments. Public route IDs are `bp-1`…`bp-5` and `pa-1`…`pa-5`.

## Continuity

Every scene has exactly twelve persistent `.sg-atom` nodes, `data-lineage="e0"` through `e11`. They retain the source event name and behavior classification in attributes. No renderer creates or removes evidence nodes. The twelve source marks compress into a 24 × 24 pixel mosaic centered at (500, 290). That same mosaic starts the application transition; its component surfaces expand into three application cards, dividers and flags. The three cards represent uses of the same aggregate signal; the visual material is distributed, not three separate participant records.

All five behavior variants share the supplied material endpoint: bands at x180, y140 + 65g, width640, height28, grouped by `eventGroups`. All five application variants share the same final cards. The prediction endpoint and application starting point match. The study annotation is kept above moving panels.

Explanatory captions inherit a nearby source anchor. They are annotations rather than added data. One annotation differs from the material endpoint: the study-status footer becomes visible for the prediction experiments. A full-page direction should introduce that annotation during the preceding hold.

## Self-review scores

Scores are reviewer judgments on a 1–5 scale. Smoothness is 4 pending real-device production QA; headless frame sampling below is encouraging but not a universal 60fps guarantee.

| ID | Technique | Continuity | Clarity | Beauty | Smoothness | Reason / content pairing |
|---|---|---:|---:|---:|---:|---|
| bp-1 | Convergence | 5 | 5 | 4 | 4 | Best default. Five bands compress, then gather; the aggregation is easy to follow. Format A. |
| bp-2 | Gauge pour | 5 | 3 | 4 | 4 | The twelve dial marks are memorable, but the dial might imply a calibrated score. Keep explicitly illustrative; Format A alternative. |
| bp-3 | Axes rotation | 5 | 3 | 3 | 4 | The orthogonal intermediate rulers show a change of representation but require annotation. Format B. |
| bp-4 | Evidence lens | 5 | 3 | 4 | 4 | Circular arrangement makes a strong visual pause, with a less literal link to learning. Format C alternative. |
| bp-5 | Ribbon fold | 5 | 4 | 4 | 4 | Compact 3D folding preserves the strips and echoes the opening stack. Format B alternative. |
| pa-1 | Point to card | 5 | 5 | 4 | 4 | Recommended. A signal opens as one sheet, then separates into its three possible uses. Format A. |
| pa-2 | Camera pullback | 5 | 4 | 4 | 4 | Oversized panels become a wider context. The instructor view benefits from an explanatory callout. Format B. |
| pa-3 | Three views / triptych | 5 | 4 | 5 | 4 | Strong spatial continuity; all three applications remain equally legible. Format C or A. |
| pa-4 | Evidence folio | 5 | 4 | 5 | 4 | The most natural echo of the opening sheet stack; works with contemplative pacing. Format B. |
| pa-5 | Continuous corridor | 5 | 3 | 4 | 4 | More depth, but more eye travel. Useful as a boundary of the design space; not the first choice. |

## Validation performed

- Viewed source, 25%, 50%, 75% and destination stills for the two baseline variants, midpoint stills for all ten, and the application destination in near-black. Fixed a scaled-border problem, overlapping card markers and ambiguity in the exam copy. Root's later 65% review caught copy overlap while panels were still stacked; all application copy now resolves only during the final18% of the transform, after the panels separate, and the destination heading reaches its fixed position before becoming visible.
- Every variant rendered without JavaScript errors in Playwright Chromium, Firefox and WebKit at 1440 × 900.
- Every variant preserved all twelve node identities and returned byte-for-byte to the same DOM after 0 → .5 → 1 → .5 → 0.
- Sampled 90 animation frames per variant per browser (2,700 total). Chromium median interval 8.3ms, p95 8.4–10.0ms. Firefox medians 8.32–8.34ms, p95 8.38–10.24ms. WebKit median17ms, p95 17–18ms. No sampled interval exceeded25ms. This measures scheduling in a headless local run, not GPU paint or production devices.
- Rendering writes only `transform` and `opacity`; labels are constructed once and source/destination text layers crossfade at their shared anchor. No clip-path, filter, animated dimensions, random paths or spring effects.

## Interpretation and remaining questions

The caption says **“To be checked in a later exam without AI.”** The exact study-status label appears in every signal experiment. No fabricated probability, accuracy, validation result or cohort is shown. The application cards say the student decides and the system informs people.

The most useful choice is whether the signal should remain qualitative in the final story or show an explicitly hypothetical likelihood scale. The latter would make gauge/axes versions more literal but needs careful copy. The all-dark palette also needs a coordinated source-band contrast pass across both transition modules before it becomes a final direction.
