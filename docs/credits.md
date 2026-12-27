# Sources, media and software

## How to read a lesson

Every study links to readings selected for that question. The writing, exercises, diagram values and proposed answers in Epoch are original teaching material. Follow the links for the original evidence, curatorial context and alternative accounts. If a source moves, [report the broken link](https://github.com/dmoliveira/history-for-computer-science-and-engineering/issues/new?template=correction.yml) with the lesson title.

The [source library](https://dmoliveira.github.io/history-for-computer-science-and-engineering/#/sources) groups identical links while keeping each lesson’s question. A numbered reference leads to the relevant item in that study. Each weekly reading links directly to its sources. In the printable editions a reference such as 〔62.1〕 means the first reading for lesson 62. Follow it to the entry in the reader for the source prompt. The [source guide](sources.md) shows how to locate a detail, cite a translation and state what remains uncertain. The [worked notes](https://dmoliveira.github.io/history-for-computer-science-and-engineering/evidence.html) give possible interpretations by Epoch. Consult the original item for its author’s words.

The course draws on the two volumes of [OpenStax World History](https://openstax.org/subjects/humanities), museum catalogues, archives and scholarly writing. Examples include the [Smithsonian Human Origins Program](https://humanorigins.si.edu/), the [Library of Congress](https://www.loc.gov/), [UNESCO World Heritage Centre](https://whc.unesco.org/), the [Computer History Museum](https://computerhistory.org/) and [CERN](https://home.cern/science/computing/birth-web). Linked resources retain their own terms. The [visual archive](archive.md) includes nine credited photographs. External texts and collection catalogues remain with their publishers.

* A lesson’s year places it in the browser chronology. The visible date label carries the period or approximation. The order of study can differ from the order of events.
* The globe uses modern coastlines from [Natural Earth](https://www.naturalearthdata.com/) packaged as [world-atlas](https://github.com/topojson/world-atlas). A point or region serves as a reference for a question. It cannot stand for the extent of a political community or the origin of a practice.
* Numerical experiments use simplified scenarios. Consult the model limits under each exercise. Treat the diagrams and the [interpretive illustrations](illustrations.md) as teaching aids.

## Production

The nine original era and cover illustrations were generated with OpenAI ImageGen. The website uses locally served WebP editions. [The cover generator](../scripts/banner.mjs) sets the title, icon and a colour wash over the aqueduct image. Rebuild it using `node scripts/banner.mjs` after installing Chromium through Playwright.

The [lab previews](../public/labs) show the actual interactive models. After building the site, use [the capture script](../scripts/lab-plates.mjs) with `node --experimental-strip-types scripts/lab-plates.mjs` to regenerate all eight. Append an era ID such as `industry` to capture just that lab. The aqueduct image also illustrates the survey if the 3D view is unavailable.

All nine voice recordings are synthetic narrations of the scripts in [audio.ts](../src/content/audio.ts), created with OpenAI Sound. The eight era introductions and the opening film use those original recordings. The loom and Web films also use the associated era narration. The interface offers optional browser speech synthesis for lesson prose. Voice availability and whether speech is processed locally depend on the browser and chosen voice.

The [film renderer](../scripts/films.mjs) draws the motion graphics programmatically using Canvas 2D and combines the frames and MP3 files with FFmpeg. The caption files are WebVTT. Regenerate the films with `npm run films` using an FFmpeg build with H.264, AAC and WebP support. Inspect all captions if a recording changes. The telegraph lab synthesises tones only when you press Play.

## Reuse

The [MIT licence](../LICENSE) covers the project’s code and original teaching material. Preserve attribution and licence notices when reusing it. External publications, library code, map data, typefaces and trademarks retain their respective rights and licences.

* [DM Sans](https://github.com/googlefonts/dm-fonts) and [Source Serif 4](https://github.com/adobe-fonts/source-serif) are self-hosted via Fontsource under the SIL Open Font License.
* [Lucide](https://lucide.dev/) provides interface icons. The temple mark is an original vector drawing.
* React, Three.js, D3, TopoJSON and related dependencies are recorded in [package-lock.json](../package-lock.json). The build collects their notices and the font licences into [licenses.txt](https://dmoliveira.github.io/history-for-computer-science-and-engineering/licenses.txt).

No course backend stores notebooks. GitHub hosts the site and discussions. Links to other sites, GitHub participation and optional Stripe contributions are subject to those services’ own terms.
