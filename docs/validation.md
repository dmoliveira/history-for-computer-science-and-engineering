# Reviewing Epoch

Start with the [live course](https://dmoliveira.github.io/history-for-computer-science-and-engineering/) or [read the complete commit history](https://github.com/dmoliveira/history-for-computer-science-and-engineering/commits/main/). The links below group adjacent commits for review. Each comparison opens the individual commits and their combined diff.

| Review | What to try |
| --- | --- |
| [Project setup](https://github.com/dmoliveira/history-for-computer-science-and-engineering/commit/d9516cc) and [curriculum, original art and media](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/d9516cc...6f1766b) | Compare a core and an advanced study. Look for a question, evidence, a technical analogy and its limits. |
| [Interface, progress, globe and labs](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/6f1766b...578951d) | Bookmark a study. Change the aqueduct fall and compare two events on the globe. |
| [Cover, community and publishing](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/578951d...4502082) | Follow the 15-minute activity in the README. Check how corrections and projects reach different audiences. |
| [Workbook, course reader and weekly progress](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/4502082...740e3fa) | Save a source note in week 1. In week 2 open the earlier note and revise the claim. |
| [Maps, lab previews, hints and readings](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/740e3fa...52b2008) | Choose both wrong answers in a knowledge check. The hints should address different errors. |
| [Photographs and guided investigations](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/52b2008...6368178) | Compare Lange’s two exposures and try the zoom and pan controls with a keyboard. |
| [Study routes, picture sheets and teaching guide](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/6368178...11225e0) | Follow “Computing & information” across eras, print a sheet and check the assessment rubric. |
| [Browser support and notebook recovery](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/11225e0...a1b0cc9) | Change the caption setting, try the telegraph without sound and check a notebook backup in a fresh profile. |
| [Offline course and collection access](https://github.com/dmoliveira/history-for-computer-science-and-engineering/compare/a1b0cc9...e1b9352) | Extract the ZIP, turn off the network, open `index.html` and go from the khipu photograph to a lesson. |

## Reproduce the checks

Use an up-to-date checkout, Node.js 24 or 26 and npm. Run these commands in the repository root. Rebuild after editing course data so the browser tests and the generated site read the same copy.

```sh
npm ci
npm run check
npx playwright install chromium firefox webkit
npm run pdf
npm run offline
EPOCH_BROWSERS=chromium,firefox,webkit npm run test:browser
```

The [Pages workflow](../.github/workflows/pages.yml) uses Node.js 24 on Ubuntu and installs the browser system dependencies with `--with-deps`. The test server mounts the production build at the same project path used by Pages. The browser tests use isolated profiles. They never post a discussion, submit a donation or read a learner’s existing browser account.

For a live check, use a checkout matching the published build. The default engine is Chromium. The following command also limits local resource use to one worker.

```sh
EPOCH_URL=https://dmoliveira.github.io/history-for-computer-science-and-engineering/ npm run test:browser -- --workers=1
```

## Scope of validation

* **Content and logic.** Check distinct lesson, note and week identifiers, source formats, hint coverage, study routes, numerical models, image dimensions, caption text and progress migration. Exercise full and blocked storage, damaged records and interleaved edits.
* **Interaction.** Visit the 64 lessons and 144 weeks, inspect the nine source photographs, use the eight labs, play the films and narrations, export and restore notes, and navigate with a keyboard. Check the aqueduct with the renderer delayed, unavailable and active. Test the visual telegraph with audio disabled.
* **Accessibility.** Check narrow screens down to 320 CSS pixels, keyboard and focus behaviour, and the no-script editions. Run axe on 31 representative routes in Chromium. The three automated scan groups run once per build, so the two other engines each report three intentional skips.
* **Offline edition.** Download the ZIP, extract it, disable the browser network and load the local entry file. Check the notebook, the public URL offered for sharing, the globe, the survey, week 144, captions, narration and the journey from a photograph to its worksheet and back. Record attempted HTTP requests as failures.
* **Publishing.** Check the three HTML editions, PDF pagination, the HTTPS Pages address and the current deployment. Inspect A4 pages for clipped content and page breaks. Print the HTML directly for US Letter.

## Release checks on 26 December 2026

At [the browser and notebook release](https://github.com/dmoliveira/history-for-computer-science-and-engineering/actions/runs/51892578787), GitHub Actions reported 24 passing Node tests and 99 passing browser checks. Six duplicate accessibility checks were skipped as described above. The workflow published the tested build to Pages.

On macOS 26.4.1 with Node.js 26.15.1, npm 11.21.3 and Playwright 1.66.1, a focused repeat of the archive, playback, script-free printing and notebook tests passed all 24 combinations across three engines. That local run used one worker with extended time limits on a busy machine. The hosted run used the time limits in [the repository configuration](../playwright.config.mjs).

The published reader and workbook each had 73 A4 pages and the picture sheets had nine. All three were tagged. Inspection of the published HTML found 499 valid navigation links within and between the three editions. The same page counts held in a local US Letter print check.

The [downloadable edition](https://dmoliveira.github.io/history-for-computer-science-and-engineering/epoch-offline.zip) was also tested locally in Chromium, Firefox and WebKit. All three opened the extracted site from disk and completed the exercise with networking disabled. A separate run against the live browser and notebook release passed all 35 Chromium checks from that version. See the [latest workflow results](https://github.com/dmoliveira/history-for-computer-science-and-engineering/actions/workflows/pages.yml) for checks of later revisions.

## Limits

Automated tests cannot establish historical accuracy, the quality of a student’s interpretation or full accessibility. The course links to 105 distinct readings. Some institutions restrict automated requests and resource availability can change. Use the [correction form](https://github.com/dmoliveira/history-for-computer-science-and-engineering/issues/new?template=correction.yml) to flag an inaccessible source or a disputed claim.

A narrow desktop viewport only approximates a phone. Physical devices, assistive technology and classroom use require human review. Browser voices and GPU support vary. The [teaching guide](teaching.md) gives alternatives to the interactive activities. The four-year schedule includes independent reading, experiments and project work.
