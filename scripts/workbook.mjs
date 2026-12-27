import { writeFileSync } from 'node:fs'
import { eras, getLesson, labLessons } from '../src/content/index.ts'
import { exhibitFor, archivePath } from '../src/content/archive.ts'
import { fieldwork } from '../src/content/fieldwork.ts'
import { projectGuide } from '../src/content/projects.ts'
import { phases, terms } from '../src/content/schedule.ts'
import { text, link, paper, readings } from './paper.mjs'
import { caseReading, evidenceStudy, seminarStyle } from './seminar.mjs'

function header(w) {
  return `<div class="over">Year ${w.year} · Term ${w.term} · ${text(eras[w.era].title)}</div>
  <h2>${text(w.title)}</h2>
  <h3 id="week-${w.number}">Week ${w.number} · ${phases[w.phase]}</h3>
  <p class="links">${link('#case-' + w.number, 'Case reading')} · ${link('#exercise-' + w.number, 'Evidence exercise')}</p>`
}

function answer(label, content) {
  return `<details><summary>${text(label)}</summary><p>${text(content)}</p></details>
  <p class="key"><strong>${text(label)}.</strong> ${text(content)}</p>`
}

function investigate(l) {
  const [source] = fieldwork[l.id]
  const item = exhibitFor(l.id)
  const { title, setup, task, hint } = l.workshop
  return `<p class="links">${link('./reader.html#' + l.id, 'Reader · ' + l.number)} ·
    ${link('./#/lesson/' + l.id, 'Interactive lesson')} ·
    ${link('./evidence.html#' + l.id, 'Worked source note')}
    ${item ? ' · ' + link('./' + archivePath(item), 'Visual archive') : ''}</p>
  <p><em>${text(l.lead)}</em></p><p>${text(source)}</p>
  ${readings(l)}
  <h3>${text(title)}</h3><p>${text(setup)}</p><p>${text(task)}</p>
  ${answer('Hint', hint)}
  <p class="cue">Record a source, an observation, your interpretation and a question it leaves open.
    ${link('./reader.html#practice-' + l.id, 'Check the solution in the reader')}.</p>`
}

function compare(l) {
  const [, id, reflection] = fieldwork[l.id]
  const visit = l.returnVisit
  const cases = [l, getLesson(id)].map((study, i) => {
    const note = visit.notes[i]
    const work = study.sources[note.source - 1]
    return `<p>${text(note.text)}</p><p class="citation">
      ${link('./reader.html#' + study.id, 'Lesson ' + study.number)} · ${link(work.url, work.name)}</p>`
  })
  const era = eras[l.era]
  return `<p><strong>Recall.</strong> ${text(l.question)}</p>
  ${cases.join('')}
  <p class="cue">${text(visit.task)}</p>
  ${l.id === labLessons[l.era] ? '<p class="links">' + link('./#/lab/' + era.id, 'Experiment · ' + era.lab) + '</p>' : ''}
  ${answer('Check your comparison', reflection)}
  ${answer('Compare a worked response', visit.example)}`
}

function project(w) {
  const era = eras[w.era]
  const guide = projectGuide(w.era)
  const drafting = w.phase === 'build'
  const sources = guide.readings.map((work) => link(work.url, work.name)).join(' · ')
  return `<p class="links">${link('./#/project/' + era.id, 'Project checklist')}</p>
  <p><em>${text(era.brief)}</em></p>
  <h3>${text(guide.title)}</h3>
  <p>${text(drafting ? guide.case : guide.objection)}</p>
  <p class="citation">${sources}</p>
  <p class="cue">${text(drafting ? guide.task : guide.check)}</p>
  ${drafting ? answer('See a first draft', guide.draft) : answer('Compare a revision', guide.revision)}
  <h3>${drafting ? 'Your draft' : 'Your revision'}</h3>
  <p>${text(drafting ? era.tasks[0] : era.tasks[2])}</p>
  <p>${text(drafting ? era.tasks[1] : era.bridge)}</p>
  <p>${drafting ? 'Keep your first attempt. Which claim would you ask another reader to challenge?' : 'Quote a sentence you changed. What evidence or objection changed your mind?'}</p>`
}

function sheet(w, later) {
  const l = w.lesson
  const first = l ? investigate(l) : project(w)
  const second = l ? compare(l) : project(later)
  const footer = (week) => `<p class="back">${link('#contents', '↑ Contents')} ·
    ${link('./#/week/' + week.number, 'Open interactive week ' + week.number)}</p>`
  return `<section class="worksheet">
    ${header(w)}${first}
    ${'<div class="rule"></div>'.repeat(5)}
    ${footer(w)}
    ${caseReading(w)}${evidenceStudy(w)}
    <div class="second-week">
      ${header(later)}${second}
      ${'<div class="rule"></div>'.repeat(6)}
      ${footer(later)}
      ${caseReading(later)}${evidenceStudy(later)}
    </div>
  </section>`
}

const contents = terms
  .map((list, i) =>
    link(
      '#week-' + list[0].number,
      'Weeks ' + list[0].number + '–' + list.at(-1).number + ' · ' + eras[i].title,
    ),
  )
  .join('')
const pairs = terms
  .map((list) =>
    list
      .filter((_, i) => i % 2 === 0)
      .map((w, i) => sheet(w, list[2 * i + 1]))
      .join(''),
  )
  .join('')
const html = paper({
  name: 'Weekly workbook',
  heading: 'Weekly workbook',
  home: './#/plan',
  back: 'Study plan',
  description: `<p>144 guided weeks across four years. Allow about 90 minutes for each week. Each assignment has a second page for the case reading and a third for the evidence exercise. Save the <a href="./reader.html">lesson reader</a> as <strong>reader.html</strong> alongside this file to work offline. The offline course ZIP includes the labs. External readings need internet access.</p>
<p><strong>First session.</strong> Read the case, investigate a source and try the exercise. Record the source’s author, title, date, page or catalogue number and a link. After writing, compare a <a href="./evidence.html">worked source note</a>.</p>
<p><strong>Return session.</strong> Try the question from memory. Compare cases, then read the feedback. Revise one sentence and explain what changed. Each term ends with two project sessions. Make a draft, then test it against a reader’s objection.</p>`,
  contents,
  body: pairs,
  extraStyle: `
   ${seminarStyle}
   .second-week{border-top:1px solid var(--rule);margin-top:2em;padding-top:2em}
   .citation{font:530 .85rem/1.45 var(--sans);color:var(--muted)}
   .citation a{overflow-wrap:anywhere}
   .worksheet details+details{margin-top:.8rem}
   .worksheet h3[id]{scroll-margin-top:1rem}
   @media print{
     .second-week{break-before:page;border:0;margin:0;padding:0}
     .worksheet{font-size:10.5pt;line-height:1.32}
     .worksheet p{margin:2.1mm 0}
     .worksheet p.citation{margin:1mm 0 2mm;font-size:9pt}
     .worksheet h2{font-size:20pt}
     .worksheet h3{font-size:14pt;margin-top:2.6mm}
     .worksheet .rule{height:6.5mm}
     .worksheet .key{margin-top:2.6mm}
   }`,
})
writeFileSync('dist/workbook.html', html)
