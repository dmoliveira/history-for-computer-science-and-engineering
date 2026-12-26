import { writeFileSync } from 'node:fs'
import { eras, getLesson, labLessons } from '../src/content/index.ts'
import { exhibitFor, archivePath } from '../src/content/archive.ts'
import { fieldwork } from '../src/content/fieldwork.ts'
import { phases, terms } from '../src/content/schedule.ts'

import { text, link, paper, readings } from './paper.mjs'
function header(w) {
  return '<h3 id="week-' + w.number + '">Week ' + w.number + ' · ' + phases[w.phase] + '</h3>'
}
function sheet(w, later) {
  const era = eras[w.era]
  const l = w.lesson
  let out =
    '<section class="worksheet"><div class="over">Year ' +
    w.year +
    ' · Term ' +
    w.term +
    ' · ' +
    text(era.title) +
    '</div>'
  out += '<h2>' + text(w.title) + '</h2>'
  if (l) {
    const [source, id, question, hint] = fieldwork[l.id]
    const paired = getLesson(id)
    const item = exhibitFor(l.id)
    out +=
      '<p class="links">' +
      link('./reader.html#' + l.id, 'Reader · ' + l.number) +
      ' · ' +
      link('./#/lesson/' + l.id, 'Interactive lesson') +
      ' · ' +
      link('./evidence.html#' + l.id, 'Worked source note') +
      (item ? ' · ' + link('./' + archivePath(item), 'Visual archive') : '') +
      '</p>'
    out += '<p><em>' + text(l.lead) + '</em></p>' + header(w) + '<p>' + text(source) + '</p>'
    out += readings(l)
    if (l.workshop) {
      const { title, setup, task, hint } = l.workshop
      out += '<h3>' + text(title) + '</h3><p>' + text(setup) + '</p><p>' + text(task) + '</p>'
      out += '<details><summary>See a hint</summary><p>' + text(hint) + '</p></details>'
      out += '<p class="key"><strong>Hint.</strong> ' + text(hint) + '</p>'
      out +=
        '<p class="cue">Record a source, an observation, your interpretation and a question it leaves open. See the course reader for the solution.</p>'
      out += '<div class="rule"></div>'.repeat(5)
      out +=
        '<div class="second-week"><div class="over">Year ' +
        w.year +
        ' · Term ' +
        w.term +
        ' · ' +
        text(era.title) +
        '</div><h2>' +
        text(later.title) +
        '</h2>'
    } else {
      out +=
        '<p class="cue">Record an observation, your interpretation, the source and a question it leaves open.</p>'
    }
    out += header(later) + '<p><strong>Recall.</strong> ' + text(l.question) + '</p>'
    if (l.returnVisit) {
      const visit = l.returnVisit
      out += [l, paired]
        .map((caseStudy, i) => {
          const { source, text: note } = visit.notes[i]
          const work = caseStudy.sources[source - 1]
          return (
            '<p>' +
            text(note) +
            '</p><p class="citation">' +
            link('./reader.html#' + caseStudy.id, 'Lesson ' + caseStudy.number) +
            ' · ' +
            link(work.url, work.name) +
            '</p>'
          )
        })
        .join('')
      out += '<p class="cue">' + text(visit.task) + '</p>'
    } else
      out +=
        '<p>Pair this case with ' +
        link('./reader.html#' + id, paired.title) +
        ' (lesson ' +
        paired.number +
        '). ' +
        text(question) +
        '</p>'
    if (l.id === labLessons[l.era])
      out += '<p class="links">' + link('./#/lab/' + era.id, 'Experiment · ' + era.lab) + '</p>'
    out +=
      '<details><summary>Check your comparison</summary><p>' +
      text(hint) +
      '</p></details><p class="key"><strong>After your draft.</strong> ' +
      text(hint) +
      '</p>'
    if (l.returnVisit) {
      out +=
        '<details><summary>Compare a worked response</summary><p>' +
        text(l.returnVisit.example) +
        '</p></details>'
      out +=
        '<p class="key"><strong>One response.</strong> ' + text(l.returnVisit.example) + '</p></div>'
    }
  } else {
    out += '<p class="links">' + link('./#/project/' + era.id, 'Project checklist') + '</p>'
    out +=
      '<p><em>' +
      text(era.brief) +
      '</em></p>' +
      header(w) +
      '<p>' +
      text(era.tasks[0]) +
      '</p><p>' +
      text(era.tasks[1]) +
      '</p>'
    out +=
      '<p class="cue">Keep your first attempt. Identify the specific claim you want someone else to challenge.</p>'
    out += header(later) + '<p>' + text(era.tasks[2]) + '</p><p>' + text(era.bridge) + '</p>'
    out +=
      '<p class="cue">Explain one change you made, the evidence behind it and one uncertainty that remains.</p>'
  }
  return (
    out +
    '<div class="rule"></div>'.repeat(6) +
    '<p class="back">' +
    link('#contents', '↑ Contents') +
    ' · ' +
    link('./#/week/' + w.number, 'Open interactive weeks') +
    '</p></section>'
  )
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
  description: `<p>144 guided weeks across four years. Each pair covers two sessions of about an hour each. Save the <a href="./reader.html">lesson reader</a> as <strong>reader.html</strong> alongside this file to work offline. The offline course ZIP includes the labs. External readings need internet access.</p>
<p><strong>First session.</strong> Investigate a source. Record its author, title, date, page or catalogue number and a link. After writing, compare a <a href="./evidence.html">worked source note</a>.</p>
<p><strong>Return session.</strong> Try the question from memory. Compare cases, then read the feedback. Revise one sentence and explain what changed. Finish each term with a project.</p>`,
  contents,
  body: pairs,
  extraStyle: `
   .second-week{border-top:1px solid var(--rule);margin-top:2em;padding-top:2em}
   .citation{font:530 .85rem/1.45 var(--sans);color:var(--muted)}
   .citation a{overflow-wrap:anywhere}
   @media print{
     .second-week{break-before:page;border:0;margin:0;padding:0}
     .worksheet:has(.second-week){font-size:10.5pt;line-height:1.32}
     .worksheet:has(.second-week) p{margin:2.1mm 0}
     .worksheet p.citation{margin:1mm 0 2mm;font-size:9pt}
     .worksheet:has(.second-week) h2{font-size:20pt}
     .worksheet:has(.second-week) h3{font-size:14pt;margin-top:2.6mm}
     .worksheet:has(.second-week) .rule{height:6.5mm}
     .worksheet .key{margin-top:2.6mm}
   }`,
})
writeFileSync('dist/workbook.html', html)
