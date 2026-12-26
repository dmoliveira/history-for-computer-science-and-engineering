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
4. Connect the evidence to a technical decision. Identify where an analogy fails. Give the reader a task, one possible worked response, a knowledge check with plausible alternatives, a distinct hint for each missed choice and an explanation.
5. For an archive photograph, confirm reuse rights and preserve the source URL, credit, dimensions and descriptive text. For a lab, include units, keyboard controls, a text readout, an example and a discussion of the simplifications. Mark invented numbers. Audio needs a transcript and films also need timed captions. Identify illustrative or synthetic media clearly.

## Send a focused change

Fork and create a branch from `main`. Use Node.js 24 or 26 and run the commands in the [README](README.md#-run-locally). The curriculum lives in [src/content](src/content). Lesson IDs are stable references used in bookmarks, notes, reviews, links and backups. If a change to a key or the storage format is unavoidable, include a migration and an old-backup test.

Run `npm run check`, `npm run pdf`, `npm run offline` and `npm run test:browser` in that order. For interface changes try keyboard navigation and a 360 px viewport. For revised content, open the generated print edition. Include screenshots when helpful. State any gaps in verification.

Keep history, visuals, software changes and publication settings in separate commits when possible. In the pull request, explain what a learner can do differently and link the supporting source. Submit material you have the right to contribute under the [project licence](LICENSE).
