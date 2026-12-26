import { writeFileSync } from 'node:fs'
import { eras, ordinal, lessons } from '../src/content/index.ts'
import { terms, weekHref } from '../src/content/schedule.ts'
import { fieldwork } from '../src/content/fieldwork.ts'
import { evidence } from '../src/content/evidence.ts'
import { findWorks, readingList } from '../src/content/references.ts'
import { link, paper, text } from './paper.mjs'

const investigations = terms.map((term) => term.filter((w) => w.phase === 'field'))

function example(week) {
  const { lesson: l } = week
  const [numbers, record, inference, limit] = evidence[l.id]
  const works = numbers
    .map((n) => {
      const work = l.sources[n - 1]
      return '<li value="' + n + '">' + link(work.url, work.name) + '</li>'
    })
    .join('')
  return `<div class="note" id="${l.id}">
 <div class="over">Lesson ${ordinal(l.number)} · Week ${week.number} · ${text(eras[l.era].title)}</div>
 <h2>${text(l.title)}</h2>
 <p class="task">${text(fieldwork[l.id][0])}</p>
 <p><strong>Observation.</strong> ${text(record)}</p>
 <p><strong>Interpretation.</strong> ${text(inference)}</p>
 <p><strong>Limit.</strong> ${text(limit)}</p>
 <ol class="sources" aria-label="Readings in the lesson">${works}</ol>
 <div class="revision"><strong>My revision.</strong> Which claim would I change, and what evidence led me to change it?
 <div class="rule"></div><div class="rule"></div></div>
 <p class="back">${link('#contents', '↑ Contents')} · ${link('./reader.html#' + l.id, 'Reader')} · ${link('./workbook.html#week-' + week.number, 'Assignment')} · ${link('./' + weekHref(week), 'Interactive week')}</p>
 </div>`
}

const body = investigations
  .map((group) =>
    group
      .map((w, i) =>
        i % 2 ? '' : '<article class="pair">' + example(w) + example(group[i + 1]) + '</article>',
      )
      .join(''),
  )
  .join('')

const html = paper({
  name: 'Worked source notes',
  heading: 'Worked source notes',
  home: './#/sources',
  back: 'Source library',
  description: `<p>Try the <a href="./workbook.html">weekly investigation</a> before looking at a note. These 64 examples show how a reader might argue from a particular source. Another answer can be just as strong with different evidence.</p>
 <p>Compare the observation, the inference and its limits. Which sentence could someone challenge? Look up the indicated record, then revise one sentence of your own.</p>
 <p>Numbers beside readings refer to the matching lesson in the <a href="./reader.html">course reader</a>. External links need internet access. A note about a source cannot substitute for reading it.</p>`,
  contents: investigations
    .map((group, i) =>
      link(
        '#' + group[0].lesson.id,
        ordinal(i + 1) +
          ' · ' +
          eras[i].title +
          ' · Lessons ' +
          ordinal(group[0].lesson.number) +
          '–' +
          ordinal(group.at(-1).lesson.number),
      ),
    )
    .join(''),
  body,
  extraStyle: `
 .note{scroll-margin-top:1rem}
 .note strong{font:660 .9em var(--sans);color:#175d50}
 .task{font-style:italic}
 .revision{font:500 .9em/1.4 var(--sans);margin-top:1.2em}
 @media screen{
 .note+.note{margin-top:2.5rem;padding-top:2rem;border-top:1px solid var(--rule)}
 .note:target h2{color:var(--rust)}
 }
 @media print{
 .note{break-inside:avoid;font-size:11pt}
 .revision{margin-top:2.6mm;font-size:9pt}
 .note+.note{margin-top:7mm;padding-top:6mm;border-top:1px solid var(--rule)}
 .note h2{font-size:17pt;margin:2mm 0}
 .note p{margin:1.6mm 0}
 .note ol.sources li{margin:.75mm 0}
 .task{border-left:2px solid var(--rust);padding-left:3mm}
 }`,
})
writeFileSync('dist/evidence.html', html)
writeFileSync('dist/reading-list.md', readingList(findWorks(lessons)))
