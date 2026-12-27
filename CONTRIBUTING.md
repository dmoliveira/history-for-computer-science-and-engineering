# Contribute to Epoch

A more precise title, an accessible figure or a better question is a useful contribution. Read the [community standards](CODE_OF_CONDUCT.md) before joining in.

## Pick a route

* [Ask about a lesson](https://github.com/dmoliveira/history-for-computer-science-and-engineering/discussions/categories/q-a). Link the page, describe what you tried and say which inference is difficult.
* [Share a project](https://github.com/dmoliveira/history-for-computer-science-and-engineering/discussions/categories/show-and-tell). Include your evidence, model assumptions and a specific request for feedback.
* [Propose a correction](https://github.com/dmoliveira/history-for-computer-science-and-engineering/issues/new?template=correction.yml). Identify the sentence, show what changes, and link a museum record, scholarly edition or reliable synthesis.
* [Report a site problem](https://github.com/dmoliveira/history-for-computer-science-and-engineering/issues/new?template=bug.yml). Give the browser, device, URL and steps. Keep backups and private notes off GitHub.
* [Discuss a larger proposal](https://github.com/dmoliveira/history-for-computer-science-and-engineering/discussions/categories/ideas) before expanding a whole era.

## A good study starts with evidence

1. Choose a specific object, action, record or place. Show how people used it and who bore the costs. Include an alternative interpretation where the record permits one.
2. Check names, units, language, location and dates. Mark approximate ranges. Explain contested attributions. An order on the timeline needs a representative year, even when the printed label is a range.
3. Include at least two stable readings. Prefer an accessible object or primary document paired with a reputable account of its context. Cite the relevant catalogue entry or section. Write original prose. Credit translations and record licence terms for any media you contribute.
4. Connect the evidence to a technical decision. Identify where an analogy fails. Give the reader a task, one possible worked response, a knowledge check with plausible alternatives, a distinct hint for each missed choice and an explanation. Use paragraph numbers in `headings` to give readers a way to jump to each part of the story.
5. For an archive photograph, confirm reuse rights and preserve the source URL, credit, dimensions and descriptive text. For a lab, include units, keyboard controls, a text readout, an example and a discussion of the simplifications. Mark invented numbers. Audio needs a transcript and films also need timed captions. Identify illustrative or synthetic media clearly.

## Check the reference in context

Read the [source guide](docs/sources.md). In a lesson’s `sources` list, give each [reading](src/content/types.ts) a short `name` with its institution or creator, the canonical HTTPS `url`, its `kind` and a `note`. Point to a precise location and ask what that evidence can or cannot establish. Cite the translation or edition you inspected. Distinguish a full document from its abstract or catalogue entry.

Use `supports: [1, 3]` for a work relevant to the first and third paragraphs of `story`. Count from one. List readings in order of first use, then any background reading with `supports` omitted. Check those numbers after moving paragraphs. Reuse the same title, URL and type across lessons, with a fresh question for each use.

Give each lesson a `workshop` with a title, enough information to start, a task, a hint and a solution that shows the reasoning. For the `returnVisit`, select a second lesson in [fieldwork.ts](src/content/fieldwork.ts). Write a new comparison, with one short account from each lesson, a problem and a worked response. The first note cites a source by its number in the current lesson. The second uses the number in the paired lesson. Check both links in the workbook.

For [projects](src/content/projects.ts), give an example that students can adapt to their own question. Include a draft, a specific objection, a test of the draft and a revision. Each source pair identifies a lesson and a reading number in that lesson.

For each week, edit the matching entry in [the era’s reading file](src/content/seminars). Use the week key from [the schedule](src/content/schedule.ts). Write two or more sections with at least 300 words of historical reading in total. Link each section to its evidence using pairs such as `['apollo', 1]` for the first source in that lesson. A comparison should draw on both cases. Use the [weekly format](src/content/seminars/types.ts) for the evidence table, three choices with individual explanations, writing task and worked example. Count the correct choice from zero. Label invented records and check that the question can be resolved from the table.

Check the [investigation](src/content/fieldwork.ts) and its [worked note](src/content/evidence.ts) together. The first array in each example identifies readings by position in this lesson, starting at one. Recheck those numbers whenever you reorder a list. State an observation, an interpretation and a limit. Try the activity using only the assigned materials.

A full print build checks the reader, workbook, worked notes and atlas. Check the three reader pages and both three-page weekly assignments for each edited lesson on A4 and US Letter. Confirm that the hints and answers open with scripts disabled.

Run `npm run audit:sources -- census` with the affected lesson IDs for an optional network check. Investigate redirects and restricted responses manually. A successful HTTP response alone cannot tell you whether a passage supports a claim. The [validation guide](docs/validation.md) explains the results.

## Send a focused change

Fork and create a branch from `main`. Use Node.js 24 or 26 and run the commands in the [README](README.md#-run-locally). The curriculum lives in [src/content](src/content). Lesson IDs are stable references used in bookmarks, notes, reviews, links and backups. If a change to a key or the storage format is unavoidable, include a migration and an old-backup test.

Run `npm run check`, `npm run pdf`, `npm run offline` and `npm run test:browser` in that order. For interface changes try keyboard navigation and a 360 px viewport. For revised content, open the generated print edition. Include screenshots when helpful. State any gaps in verification.

Keep history, visuals, software changes and publication settings in separate commits when possible. In the pull request, explain what a learner can do differently and link the supporting source. Submit material you have the right to contribute under the [project licence](LICENSE).
