# Reference study · 7 December 2026

Open `index.html` directly in a browser. It is self-contained apart from its adjacent captures and clips: no server is required. Search, filter by technique, and open a reference to inspect its screenshot pair and MP4.

There are **31 references**: **26 live-site captures** and **5 local replays of official Codrops source**. Every entry has a URL, technique tags, a concrete borrowing idea, visual observations, an opening screenshot, a later screenshot, and a recording. The board labels editorial references, interaction examples, discovery indexes, and award case studies separately. A source appearing here is not a claim that it is scroll-scrubbed or that its implementation meets this project's constraints.

## Findings to carry into the design space

| Reference | Useful relationship | Best experiment |
| --- | --- | --- |
| [Bret Victor · Ladder of Abstraction](https://worrydream.com/LadderOfAbstraction/) | The same concrete example survives successive changes of abstraction. | Carry persistent event IDs from the IDE into behavior groups and the prediction. |
| [Making Software](https://www.makingsoftware.com/) | Parts separate along a common axis, with small labels nearby. | Exploded IDE / event planes and a five-layer opening stack. |
| [Codrops · Scroll-based Layout Animations](https://tympanus.net/Development/ScrollBasedLayoutAnimations/) | The same visual units move between grid, focal, and stacked arrangements. | FLIP rows-to-lanes and prediction-to-application expansion. |
| [Codrops · Layout Formations](https://tympanus.net/Development/OnScrollLayoutFormations/) | A layout is assembled from units whose travel remains visible. | Telemetry rows fuse into behavior bands; do not remove them before their destination is clear. |
| [Codrops · Image to Grid](https://tympanus.net/Development/ImageToGridTransition/) | A focal image becomes a cell within a larger system. | A flagged prediction becomes the selected student inside an instructor view. |
| [Apple · AirPods Pro](https://www.apple.com/airpods-pro/) | A product occupies one quiet visual stage with room for the caption. | Minimal density, contemplative pace, and a hold after each transformation. |
| [Linear · Build](https://linear.app/build) | Detailed UI and exploded diagram planes share a quiet dark field. | All-dark alternative with rich details and a single visual center. |
| [Vercel · Fluid](https://vercel.com/fluid) | Thin timeline units make a process readable. | Events become ticks, then fuse into behavior spans. |
| [Rauno · Web Interface Guidelines](https://interfaces.rauno.me/) | Feedback remains close to its trigger and animations respect the size of an interaction. | Keep explanations attached to the thing that changed; pause offscreen work. |
| [KPR](https://kprverse.com/) | Changes of scale and masking connect a continuous visual world. | Scanner and zoom-through trials; preserve identity more strictly than the theatrical source. |

The central choice is semantic: a transition is strongest when the viewer can identify which source objects became the destination. The visual surface can then vary between all-light, descent, and all-dark without changing that mapping. Sources using clip paths, shader distortion, gradients, color, or time-triggered motion are references for relationships only. The lab's transform/opacity and reversible-scroll rules still apply.

## Capture method

- Firecrawl was checked first; the account had zero remaining credits. Web search plus Playwright browser captures provided the fallback.
- Chromium at 1280 × 800, device scale 1. Screenshot pairs are JPEG; MP4 recordings are H.264 at 960 × 600 with a final hold.
- Most clips are approximately 8 seconds. The click-triggered Image-to-Grid clip is 12 seconds so it includes the initial image and its expansion into a grid.
- The capture script scrolls up to 6,200 pixels, with shorter travel for selected product stories. It does not crawl every section or activate every embedded control. The Image-to-Grid source explicitly activates Enter.
- Each capture was inspected using screenshot pairs and a four-frame video contact strip. The board was checked at 1440px and 390px widths; filters, search, dialog opening/closing, and overflow were checked in Chromium.
- Raw observations and response status are retained in `evidence/`. `data.json` is the board manifest. `notes.json` contains the written judgment. `build-board.cjs` embeds the manifest into `index.html` for file:// use.
- These recordings are visual evidence, not performance measurements of the original sites.

## Loading limitations and provenance

Codrops' live demo host returned Cloudflare verification pages in the automated browser. Those challenge screens are not counted as references. Five demos were instead run locally from their official public GitHub repositories, unmodified. Each board entry identifies this explicitly and retains the source-repository URL. The local source caches are ignored by Git and are never deployed. Reference screenshots and clips are committed as review artifacts; they are not private from people who can read the branch. Commit provenance is saved in `source-revisions.json`.

Apple's product media sometimes loads late in the headless browser. Those entries disclose the limitation. The dedicated PROLED MacBook story overloaded the software renderer; the retained MacBook reference uses the Liquid Retina XDR story instead. Lusion's loader required an extended wait. The live Lusion capture and the historical Lusion v3 award case are distinct references and are not treated as the same version.

## Keeping reference assets off public site routes

All third-party captures stay in `refs/`. Nothing here is imported by the Next app or copied into `public/`. Do not create a public reference route or move these captures into site assets. The reference board is for local review; the hosted lab should link to source URLs or describe the techniques without embedding these copyrighted captures.

## Reproduce

Run `node scripts/reference-capture.mjs` from the repository root. The capture helper expects Playwright and ffmpeg. The current script uses this Mac's already installed Playwright package. For the five official-source replays, clone the repository URLs in `data.json` into the corresponding directories under `refs/.source-cache/` and serve that directory on localhost port 8777. Details of each exact replay URL are in the manifest. Run `node refs/build-board.cjs` after changing captures or notes.
