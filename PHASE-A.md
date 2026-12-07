# Scroll story · Phase A

Start at `/research/lab`. Open the reference board locally at `refs/index.html`; its third-party images and videos are intentionally not available on public site routes.

| Deliverable | Location |
|---|---|
| Twenty studies, controls and format gallery | `/research/lab` |
| Isolated, scroll-scrubbed study | `/research/lab/prototype/it-1` (also it-2…5, tb-1…5, bp-1…5, pa-1…5) |
| Three content formats, 42 minimal/rich frames | `/research/lab/content` |
| Three rough one-minute animatics | `/research/lab/animatics` |
| Twenty study MP4s and three animatic MP4s | `public/lab/recordings/` (linked from every study) |
| 31-reference board, screenshots and clips | `refs/index.html` |
| Design map | `DESIGN-SPACE.md` |
| Ranked transitions, formats and three questions | `SHORTLIST.md` |
| Frame-by-frame content review | `CONTENT-REVIEW.md` |
| Synthetic data boundaries | `DATA-PROVENANCE.md` |
| Checks and performance limitations | `VERIFICATION.md` |

## Run locally

Use Node 22, `npm ci`, then `npm run dev`. The lab is additive; the homepage has not been edited. The public assets are plain ES modules, hosted by the existing Next app. A small route wrapper preserves the requested `/research/lab` URLs while keeping the experiments isolated from the portfolio's styling.

For automated review, run `node scripts/lab-qa.mjs` with the local server running. The scripts default to `http://localhost:3018`; override with `LAB_URL`. They use this Mac's existing Playwright installation; set `PLAYWRIGHT_MODULE` to a compatible Playwright module path elsewhere. `node scripts/record-lab.mjs studies` and `node scripts/record-lab.mjs animatics` regenerate the MP4s and require ffmpeg.

Do not run a Next development server and a production build against the same `.next` directory at the same time. Stop the dev server before building.

No final page, production deploy or merge is part of this phase. Choose a direction from the shortlist before Phase B.
